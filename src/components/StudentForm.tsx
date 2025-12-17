import {
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useState, useEffect } from 'react';
import { studentsApi } from '../api';

export interface StudentFormData {
  name: string;
  email: string;
}

interface StudentFormProps {
  initialData?: StudentFormData | null;
  studentId?: number | null;
  onSubmit?: (data: StudentFormData) => Promise<void>;
  onSuccess?: () => void;
  onCancel?: () => void;
  submitLabel?: string;
}

export default function StudentForm({
  initialData = null,
  studentId = null,
  onSubmit,
  onSuccess,
  onCancel,
  submitLabel,
}: StudentFormProps) {
  const [formData, setFormData] = useState<StudentFormData>({
    name: initialData?.name || '',
    email: initialData?.email || '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Update form data when initialData changes
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
      });
    } else {
      setFormData({ name: '', email: '' });
    }
    setError(null);
  }, [initialData]);

  const handleChange = (field: keyof StudentFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
    // Clear error when user starts typing
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      // If custom onSubmit handler is provided, use it
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Otherwise, use default API calls
        if (studentId) {
          // Update existing student
          await studentsApi.update(studentId, formData);
        } else {
          // Create new student
          await studentsApi.create(formData);
        }
      }

      // Call success callback if provided
      if (onSuccess) {
        onSuccess();
      }

      // Reset form if not editing
      if (!studentId) {
        setFormData({ name: '', email: '' });
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Failed to save student. Please try again.';
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData(initialData || { name: '', email: '' });
    setError(null);
    if (onCancel) {
      onCancel();
    }
  };

  const isEditMode = !!studentId;
  const displaySubmitLabel = submitLabel || (isEditMode ? 'Update' : 'Add');

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        autoFocus
        fullWidth
        label="Name"
        variant="outlined"
        value={formData.name}
        onChange={handleChange('name')}
        required
        disabled={submitting}
        margin="normal"
        error={!!error && !formData.name}
        helperText={error && !formData.name ? 'Name is required' : ''}
      />

      <TextField
        fullWidth
        label="Email"
        type="email"
        variant="outlined"
        value={formData.email}
        onChange={handleChange('email')}
        required
        disabled={submitting}
        margin="normal"
        error={!!error && !formData.email}
        helperText={
          error && !formData.email
            ? 'Email is required'
            : formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
            ? 'Please enter a valid email address'
            : ''
        }
      />

      <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
        {onCancel && (
          <Button
            onClick={handleCancel}
            disabled={submitting}
            variant="outlined"
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="contained"
          disabled={submitting || !formData.name || !formData.email}
          startIcon={submitting ? <CircularProgress size={16} /> : null}
        >
          {submitting ? 'Saving...' : displaySubmitLabel}
        </Button>
      </Box>
    </Box>
  );
}

