import { Paper, Skeleton, Stack, Box } from "@mui/material";

export const ColumnSkeleton = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        width: 280,
        minHeight: 400,
        bgcolor: "#F8F8F8",
        borderRadius: 2,
        p: 1.5,
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={1.5}
      >
        <Skeleton variant="text" width={90} height={20} />
        <Skeleton variant="circular" width={24} height={24} />
      </Stack>

      <Stack spacing={1}>
        {[1, 2, 3].map((i) => (
          <Paper key={i} variant="outlined" sx={{ p: 1.2, borderRadius: 2 }}>
            <Stack spacing={1}>
              <Skeleton variant="text" width="70%" height={18} />
              <Stack direction="row" alignItems="center" spacing={1}>
                <Skeleton variant="rectangular" width={18} height={18} />
                <Skeleton variant="text" width={40} height={14} />
                <Box sx={{ ml: "auto" }}>
                  <Skeleton variant="circular" width={20} height={20} />
                </Box>
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>

      <Stack direction="row" alignItems="center" spacing={1} mt={1.5}>
        <Skeleton variant="circular" width={20} height={20} />
        <Skeleton variant="text" width={60} height={16} />
      </Stack>
    </Paper>
  );
};
