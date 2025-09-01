import { Box, CircularProgress, Typography, Skeleton } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

interface LoadingSpinnerProps {
  message?: string;
  size?: number;
  fullScreen?: boolean;
}

export const LoadingSpinner = ({ 
  message = "Cargando...", 
  size = 40, 
  fullScreen = false 
}: LoadingSpinnerProps) => {
  const containerStyles: SxProps<Theme> = fullScreen 
    ? {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        width: "100%",
        bgcolor: "background.paper",
      }
    : {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        gap: 2,
      };

  return (
    <Box sx={containerStyles}>
      <CircularProgress 
        size={size} 
        sx={{ 
          color: "secondary.main",
          mb: message ? 1 : 0 
        }} 
      />
      {message && (
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ textAlign: "center" }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
};

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

export const TableSkeleton = ({ rows = 5, columns = 4 }: TableSkeletonProps) => {
  return (
    <Box sx={{ padding: "10px" }}>
      {/* Table header skeleton */}
      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <Skeleton 
          variant="rectangular" 
          width="30%" 
          height={56} 
          sx={{ borderRadius: "10px 0 0 0" }}
        />
        {Array.from({ length: columns - 1 }).map((_, index) => (
          <Skeleton 
            key={index}
            variant="rectangular" 
            width={`${70 / (columns - 1)}%`} 
            height={56}
            sx={{ borderRadius: index === columns - 2 ? "0 10px 0 0" : 0 }}
          />
        ))}
      </Box>
      
      {/* Table rows skeleton */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <Box key={rowIndex} sx={{ display: "flex", gap: 1, mb: 1 }}>
          <Skeleton 
            variant="rectangular" 
            width="30%" 
            height={48}
            sx={{ borderRadius: rowIndex === rows - 1 ? "0 0 0 10px" : 0 }}
          />
          {Array.from({ length: columns - 1 }).map((_, colIndex) => (
            <Skeleton 
              key={colIndex}
              variant="rectangular" 
              width={`${70 / (columns - 1)}%`} 
              height={48}
              sx={{ 
                borderRadius: rowIndex === rows - 1 && colIndex === columns - 2 ? "0 0 10px 0" : 0 
              }}
            />
          ))}
        </Box>
      ))}
    </Box>
  );
};
