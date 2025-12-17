import {
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material';
import { useState, useEffect } from 'react';
import SaveIcon from '@mui/icons-material/Save';
import { settingsApi } from '../api';

interface SettingsData {
  qrCodeExpiryTime: number; // in minutes
  tokenExpiration: number; // in hours
  apiUrl: string;
}

export default function Settings() {
  const [settings, setSettings] = useState<SettingsData>({
    qrCodeExpiryTime: 5,
    tokenExpiration: 24,
    apiUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [originalSettings, setOriginalSettings] = useState<SettingsData | null>(null);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await settingsApi.get();
      const data = response.data?.data || response.data;
      
      if (data) {
        const settingsData: SettingsData = {
          qrCodeExpiryTime: data.qrCodeExpiryTime || 5,
          tokenExpiration: data.tokenExpiration || 24,
          apiUrl: data.apiUrl || import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
        };
        setSettings(settingsData);
        setOriginalSettings(settingsData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load settings');
      // Use default values on error
      const defaultSettings: SettingsData = {
        qrCodeExpiryTime: 5,
        tokenExpiration: 24,
        apiUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
      };
      setSettings(defaultSettings);
      setOriginalSettings(defaultSettings);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  useEffect(() => {
    // Check if settings have changed
    if (originalSettings) {
      const changed =
        settings.qrCodeExpiryTime !== originalSettings.qrCodeExpiryTime ||
        settings.tokenExpiration !== originalSettings.tokenExpiration ||
        settings.apiUrl !== originalSettings.apiUrl;
      setHasChanges(changed);
    }
  }, [settings, originalSettings]);

  const handleChange = (field: keyof SettingsData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'apiUrl' 
      ? e.target.value 
      : parseFloat(e.target.value) || 0;
    
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError(null);
    setSuccess(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      // Validate inputs
      if (settings.qrCodeExpiryTime <= 0) {
        throw new Error('QR code expiry time must be greater than 0');
      }
      if (settings.tokenExpiration <= 0) {
        throw new Error('Token expiration must be greater than 0');
      }
      if (!settings.apiUrl || !settings.apiUrl.trim()) {
        throw new Error('API URL is required');
      }

      // Try to validate URL format
      try {
        new URL(settings.apiUrl);
      } catch {
        throw new Error('Please enter a valid API URL');
      }

      await settingsApi.update(settings);
      setOriginalSettings({ ...settings });
      setHasChanges(false);
      setSuccess('Settings saved successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (originalSettings) {
      setSettings({ ...originalSettings });
      setError(null);
      setSuccess(null);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        ⚙️ Settings
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess(null)}>
          {success}
        </Alert>
      )}

      <Paper sx={{ p: 4 }}>
        <form onSubmit={handleSave}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
            System Configuration
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: 'repeat(2, 1fr)',
              },
              gap: 3,
            }}
          >
            <TextField
              fullWidth
              label="QR Code Expiry Time"
              type="number"
              value={settings.qrCodeExpiryTime}
              onChange={handleChange('qrCodeExpiryTime')}
              helperText="Time in minutes before QR code expires"
              required
              inputProps={{ min: 1, step: 1 }}
              InputProps={{
                endAdornment: <Typography variant="body2" color="text.secondary">minutes</Typography>,
              }}
            />

            <TextField
              fullWidth
              label="Token Expiration"
              type="number"
              value={settings.tokenExpiration}
              onChange={handleChange('tokenExpiration')}
              helperText="Time in hours before authentication token expires"
              required
              inputProps={{ min: 1, step: 1 }}
              InputProps={{
                endAdornment: <Typography variant="body2" color="text.secondary">hours</Typography>,
              }}
            />
          </Box>

          <Divider sx={{ my: 2 }} />

          <TextField
            fullWidth
            label="API Base URL"
            type="url"
            value={settings.apiUrl}
            onChange={handleChange('apiUrl')}
            helperText="Base URL for API endpoints (e.g., http://localhost:3000/api)"
            required
            placeholder="http://localhost:3000/api"
          />

          <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
            {hasChanges && (
              <Button
                variant="outlined"
                onClick={handleReset}
                disabled={saving}
              >
                Reset
              </Button>
            )}
            <Button
              type="submit"
              variant="contained"
              startIcon={saving ? <CircularProgress size={16} /> : <SaveIcon />}
              disabled={saving || !hasChanges}
            >
              {saving ? 'Saving...' : 'Save Settings'}
            </Button>
          </Box>
        </form>
      </Paper>

      <Paper sx={{ p: 3, mt: 3, bgcolor: 'background.paper' }}>
        <Typography variant="body2" color="text.secondary">
          <strong>Note:</strong> Changes to these settings will affect system behavior. 
          Please ensure all values are correct before saving.
        </Typography>
      </Paper>
    </Box>
  );
}
