import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  CircularProgress,
  Alert,
  Button,
  TextField,
  MenuItem,
} from '@mui/material';
import { useState, useEffect } from 'react';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { reportsApi } from '../api';
import { getErrorMessage, normalizeApiResponse } from '../utils/apiHelpers';

interface AttendanceRecord {
  id: number;
  studentName: string;
  studentEmail: string;
  lectureName: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  checkInTime?: string;
}

export default function Reports() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exporting, setExporting] = useState<'csv' | 'pdf' | null>(null);
  
  // Filter states
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedLecture, setSelectedLecture] = useState<string>('all');
  const [lectures, setLectures] = useState<{ id: number; title: string }[]>([]);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError(null);
      const params: { startDate?: string; endDate?: string; lectureId?: number } = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (selectedLecture !== 'all') params.lectureId = parseInt(selectedLecture);

      const response = await reportsApi.getAttendance(params);
      const data = normalizeApiResponse<AttendanceRecord[]>(response);
      setAttendance(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(getErrorMessage(err) || 'Failed to load attendance data');
      setAttendance([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch lectures for filter dropdown
    const mockLectures = [
      { id: 1, title: 'Introduction to React' },
      { id: 2, title: 'Advanced TypeScript' },
      { id: 3, title: 'Database Design' },
      { id: 4, title: 'Web Development Fundamentals' },
    ];
    setLectures(mockLectures);
    
    fetchAttendance();
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [startDate, endDate, selectedLecture]);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };


  const handleExportCSV = async () => {
    try {
      setExporting('csv');
      const params: { startDate?: string; endDate?: string; lectureId?: number } = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (selectedLecture !== 'all') params.lectureId = parseInt(selectedLecture);

      // Try API call first
      try {
        await reportsApi.exportCSV(params);
      } catch {
        // If API fails, generate CSV client-side
        const csvContent = generateCSV(attendance);
        downloadFile(csvContent, 'attendance-report.csv', 'text/csv');
      }
    } catch (err) {
      setError('Failed to export CSV');
    } finally {
      setExporting(null);
    }
  };

  const handleExportPDF = async () => {
    try {
      setExporting('pdf');
      const params: { startDate?: string; endDate?: string; lectureId?: number } = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (selectedLecture !== 'all') params.lectureId = parseInt(selectedLecture);

      // Try API call first
      try {
        await reportsApi.exportPDF(params);
      } catch {
        // If API fails, show alert (PDF generation requires backend)
        alert('PDF export requires backend implementation. Please use the API endpoint.');
      }
    } catch (err) {
      setError('Failed to export PDF');
    } finally {
      setExporting(null);
    }
  };

  const generateCSV = (data: AttendanceRecord[]): string => {
    const headers = ['ID', 'Student Name', 'Student Email', 'Lecture Name', 'Date', 'Status', 'Check-In Time'];
    const rows = data.map((record) => [
      record.id.toString(),
      record.studentName,
      record.studentEmail,
      record.lectureName,
      formatDate(record.date),
      record.status,
      record.checkInTime || 'N/A',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    return csvContent;
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const filteredAttendance = attendance.filter((record) => {
    if (selectedLecture !== 'all') {
      const lecture = lectures.find((l) => l.id === parseInt(selectedLecture));
      if (lecture && record.lectureName !== lecture.title) {
        return false;
      }
    }
    if (startDate) {
      const recordDate = new Date(record.date);
      const filterStartDate = new Date(startDate);
      if (recordDate < filterStartDate) return false;
    }
    if (endDate) {
      const recordDate = new Date(record.date);
      const filterEndDate = new Date(endDate);
      filterEndDate.setHours(23, 59, 59, 999);
      if (recordDate > filterEndDate) return false;
    }
    return true;
  });

  if (loading && attendance.length === 0) {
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
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          📄 Attendance Reports
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={exporting === 'csv' ? <CircularProgress size={16} /> : <FileDownloadIcon />}
            onClick={handleExportCSV}
            disabled={!!exporting || filteredAttendance.length === 0}
          >
            Export CSV
          </Button>
          <Button
            variant="outlined"
            startIcon={exporting === 'pdf' ? <CircularProgress size={16} /> : <PictureAsPdfIcon />}
            onClick={handleExportPDF}
            disabled={!!exporting || filteredAttendance.length === 0}
          >
            Export PDF
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Filters
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(3, 1fr)',
            },
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            label="Start Date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
          />
          <TextField
            fullWidth
            label="End Date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
          />
          <TextField
            fullWidth
            select
            label="Lecture"
            value={selectedLecture}
            onChange={(e) => setSelectedLecture(e.target.value)}
          >
            <MenuItem value="all">All Lectures</MenuItem>
            {lectures.map((lecture) => (
              <MenuItem key={lecture.id} value={lecture.id.toString()}>
                {lecture.title}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Student Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Student Email</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Lecture Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Check-In Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAttendance.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No attendance records found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredAttendance.map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell>{record.id}</TableCell>
                  <TableCell>{record.studentName}</TableCell>
                  <TableCell>{record.studentEmail}</TableCell>
                  <TableCell>{record.lectureName}</TableCell>
                  <TableCell>{formatDate(record.date)}</TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        color: `${
                          record.status === 'present'
                            ? 'success.main'
                            : record.status === 'absent'
                            ? 'error.main'
                            : 'warning.main'
                        }`,
                        fontWeight: 500,
                        textTransform: 'capitalize',
                      }}
                    >
                      {record.status}
                    </Typography>
                  </TableCell>
                  <TableCell>{record.checkInTime || 'N/A'}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {filteredAttendance.length > 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Showing {filteredAttendance.length} of {attendance.length} records
        </Typography>
      )}
    </Box>
  );
}
