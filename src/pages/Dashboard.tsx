import { 
  Paper, 
  Typography, 
  Box, 
  CircularProgress,
  Alert,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { dashboardApi } from '../api';
import { getErrorMessage, normalizeApiResponse } from '../utils/apiHelpers';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import EventIcon from '@mui/icons-material/Event';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

interface DashboardStats {
  totalStudents: number;
  totalLecturers: number;
  activeSessions: number;
  averageAttendance: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await dashboardApi.getStats();
        
        // Normalize response data
        const data = normalizeApiResponse<DashboardStats>(response);
        
        setStats({
          totalStudents: data.totalStudents || 0,
          totalLecturers: data.totalLecturers || 0,
          activeSessions: data.activeSessions || 0,
          averageAttendance: data.averageAttendance || 0,
        });
      } catch (err) {
        setError(getErrorMessage(err) || 'Failed to load statistics');
        setStats({
          totalStudents: 0,
          totalLecturers: 0,
          activeSessions: 0,
          averageAttendance: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Students',
      value: stats?.totalStudents ?? 0,
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: 'primary',
    },
    {
      title: 'Total Lecturers',
      value: stats?.totalLecturers ?? 0,
      icon: <SchoolIcon sx={{ fontSize: 40 }} />,
      color: 'secondary',
    },
    {
      title: 'Active Sessions',
      value: stats?.activeSessions ?? 0,
      icon: <EventIcon sx={{ fontSize: 40 }} />,
      color: 'success',
    },
    {
      title: 'Average Attendance',
      value: stats?.averageAttendance ? `${stats.averageAttendance}%` : '0%',
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
      color: 'info',
    },
  ];

  if (loading && !stats) {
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
        Dashboard Overview
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 3,
        }}
      >
        {statCards.map((card) => (
          <Paper
            key={card.title}
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              transition: '0.3s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 6,
              },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 2,
              }}
            >
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: `${card.color}.main`,
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {card.icon}
              </Box>
            </Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1, fontWeight: 500 }}
            >
              {card.title}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: `${card.color}.main`,
              }}
            >
              {loading ? (
                <CircularProgress size={24} sx={{ color: `${card.color}.main` }} />
              ) : (
                card.value
              )}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
