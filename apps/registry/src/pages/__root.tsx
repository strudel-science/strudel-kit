import {
  AppBar,
  Box,
  Button,
  CssBaseline,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const queryClient = new QueryClient();

const BLOCK_LINKS = [
  { label: "Compare Data", to: "/compare-data" },
  { label: "Contribute Data", to: "/contribute-data" },
  { label: "Explore Data", to: "/explore-data" },
  { label: "Monitor Activities", to: "/monitor-activities" },
  { label: "Run Computation", to: "/run-computation" },
  { label: "Search Data Repositories", to: "/search-data-repositories" },
] as const;

export const Route = createRootRoute({
  component: RootLayout,
});
// test test
function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <CssBaseline />
        <Box
          sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
        >
          <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{ backgroundColor: "grey.900", color: "common.white" }}
          >
            <Toolbar
              variant="dense"
              sx={{
                gap: 2,
                flexWrap: "wrap",
                minHeight: 36,
                paddingLeft: 2,
                paddingRight: 2,
              }}
            >
              <Typography
                component={Link}
                to="/"
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "inherit",
                  mr: 1,
                }}
              >
                STRUDEL Task Flows
              </Typography>
              <Stack direction="row" spacing={0.5} sx={{ flexWrap: "wrap" }}>
                {BLOCK_LINKS.map((item) => (
                  <Button
                    key={item.to}
                    component={Link}
                    to={item.to}
                    size="small"
                    color="inherit"
                    sx={{
                      textTransform: "none",
                      "&:hover": { backgroundColor: "grey.800" },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Stack>
            </Toolbar>
          </AppBar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Outlet />
          </Box>
        </Box>
      </LocalizationProvider>
    </QueryClientProvider>
  );
}
