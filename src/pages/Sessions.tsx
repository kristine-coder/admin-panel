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
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import { useState, useEffect } from 'react';
import { sessionsApi } from '../api';
import { getErrorMessage, normalizeApiResponse } from '../utils/apiHelpers';

interface Session {
  id: number;
  lectureName: string;
  date: string;
  status: 'active' | 'past';
  attendeesCount: number;
  lecturer?: string;
  location?: string;
}

export default function Sessions() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'past'>('all');

  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await sessionsApi.getAll();
      const data = normalizeApiResponse<Session[]>(response);
      setSessions(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(getErrorMessage(err) || 'Failed to load sessions');
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'past':
        return 'default';
      default:
        return 'default';
    }
  };

  const filteredSessions = sessions.filter((session) => {
    if (filter === 'all') return true;
    return session.status === filter;
  });

  const activeCount = sessions.filter((s) => s.status === 'active').length;
  const pastCount = sessions.filter((s) => s.status === 'past').length;

  if (loading && sessions.length === 0) {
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
        🎓 Sessions
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ mb: 3 }}>
        <Tabs
          value={filter}
          onChange={(_, newValue) => setFilter(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab
            label={`All (${sessions.length})`}
            value="all"
          />
          <Tab
            label={`Active (${activeCount})`}
            value="active"
          />
          <Tab
            label={`Past (${pastCount})`}
            value="past"
          />
        </Tabs>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Lecture Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Date & Time</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">
                Attendees
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Lecturer</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSessions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No {filter !== 'all' ? filter : ''} sessions found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredSessions.map((session) => (
                <TableRow key={session.id} hover>
                  <TableCell>{session.id}</TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {session.lectureName}
                    </Typography>
                  </TableCell>
                  <TableCell>{formatDate(session.date)}</TableCell>
                  <TableCell>
                    <Chip
                      label={session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                      color={getStatusColor(session.status) as 'success' | 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {session.attendeesCount}
                    </Typography>
                  </TableCell>
                  <TableCell>{session.lecturer || 'N/A'}</TableCell>
                  <TableCell>{session.location || 'N/A'}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
