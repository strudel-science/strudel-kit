import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface TaskFlowPreviewProps {
  /** Live demo URL rendered inside the iframe */
  src: string;
  /** Accessible title for the iframe */
  title: string;
  /** Optional height for the preview container (defaults to 610) */
  height?: number | string;
}

const HEADER_HEIGHT = 40;

export default function TaskFlowPreview({
  src,
  title,
  height = 610,
}: TaskFlowPreviewProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height,
        border: 1,
        borderColor: "divider",
        borderRadius: 1,
        overflow: "hidden",
        bgcolor: "background.paper",
        mb: 3,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={1}
        sx={{
          px: 2,
          borderBottom: 1,
          borderColor: "divider",
          bgcolor: "action.hover",
          height: HEADER_HEIGHT,
          flexShrink: 0,
        }}
      >
        <Typography
          noWrap
          sx={{
            color: "text.secondary",
            fontSize: "0.875rem",
          }}
        >
          {src}
        </Typography>
        <Button
          component="a"
          endIcon={<OpenInNewIcon fontSize="small" />}
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          size="small"
          aria-label={`Open ${title} in new tab`}
          sx={{ color: "text.secondary" }}
        >
          Open in new tab
        </Button>
      </Stack>
      <Box
        component="iframe"
        src={src}
        title={title}
        loading="lazy"
        sx={{
          width: "100%",
          flex: 1,
          border: 0,
          display: "block",
          bgcolor: "background.default",
        }}
      />
    </Box>
  );
}
