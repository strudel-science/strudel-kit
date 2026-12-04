import React, { useMemo, useState } from "react";
import CodeBlock from "@theme/CodeBlock";
import { useColorMode } from "@docusaurus/theme-common";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import { Stack } from "@mui/material";

export interface RegistryBlockFile {
  path: string;
  content?: string;
  type?: string;
  target?: string;
}

export interface RegistryBlock {
  name?: string;
  title?: string;
  files: RegistryBlockFile[];
}

interface BlockCodeExplorerProps {
  /** A built shadcn registry block JSON (e.g. from `@registry-r/<block>.json`) */
  block: RegistryBlock;
  /** Optional height for the code explorer container (defaults to 560) */
  height?: number | string;
}

interface NormalizedFile {
  displayPath: string;
  content: string;
  language: string;
}

interface TreeNode {
  name: string;
  fullPath: string;
  isFolder: boolean;
  children: TreeNode[];
  file?: NormalizedFile;
}

const HEADER_HEIGHT = 36;

function normalizePath(file: RegistryBlockFile): string {
  const raw = file.target || file.path;
  return raw.replace(/^~\/+/, "").replace(/^\/+/, "");
}

function getLanguageFromPath(filePath: string): string {
  const ext = filePath.split(".").pop()?.toLowerCase() ?? "";
  switch (ext) {
    case "tsx":
      return "tsx";
    case "ts":
      return "ts";
    case "jsx":
      return "jsx";
    case "js":
    case "mjs":
    case "cjs":
      return "js";
    case "json":
      return "json";
    case "css":
      return "css";
    case "html":
      return "html";
    case "md":
    case "mdx":
      return "markdown";
    case "py":
      return "python";
    case "sh":
    case "bash":
      return "bash";
    case "yml":
    case "yaml":
      return "yaml";
    default:
      return "text";
  }
}

function buildFileTree(files: NormalizedFile[]): {
  roots: TreeNode[];
  folderPaths: string[];
} {
  const roots: TreeNode[] = [];
  const folderPaths: string[] = [];

  for (const file of files) {
    const parts = file.displayPath.split("/");
    let siblings = roots;
    let currentPath = "";

    parts.forEach((part, idx) => {
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      const isLast = idx === parts.length - 1;

      let existing = siblings.find((n) => n.name === part);
      if (!existing) {
        existing = {
          name: part,
          fullPath: currentPath,
          isFolder: !isLast,
          children: [],
          file: isLast ? file : undefined,
        };
        siblings.push(existing);
        if (!isLast) {
          folderPaths.push(currentPath);
        }
      }

      siblings = existing.children;
    });
  }

  const sortNodes = (nodes: TreeNode[]): TreeNode[] => {
    nodes.sort((a, b) => {
      if (a.isFolder !== b.isFolder) {
        return a.isFolder ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
    nodes.forEach((n) => {
      if (n.isFolder) {
        sortNodes(n.children);
      }
    });
    return nodes;
  };

  return {
    roots: sortNodes(roots),
    folderPaths,
  };
}

interface TreeBranchProps {
  nodes: TreeNode[];
  depth: number;
  selectedPath: string;
  expandedFolders: Set<string>;
  onSelectFile: (path: string) => void;
  onToggleFolder: (path: string) => void;
}

function TreeBranch({
  nodes,
  depth,
  selectedPath,
  expandedFolders,
  onSelectFile,
  onToggleFolder,
}: TreeBranchProps) {
  return (
    <List disablePadding dense>
      {nodes.map((node) => {
        if (node.isFolder) {
          const isOpen = expandedFolders.has(node.fullPath);
          return (
            <React.Fragment key={node.fullPath}>
              <ListItemButton
                onClick={() => onToggleFolder(node.fullPath)}
                sx={{
                  pl: 1 + depth * 1.5,
                  pr: 1,
                  py: 0.4,
                  minHeight: 30,
                }}
              >
                <ListItemIcon sx={{ minWidth: 20 }}>
                  {isOpen ? (
                    <ExpandMoreIcon sx={{ fontSize: 16 }} />
                  ) : (
                    <ChevronRightIcon sx={{ fontSize: 16 }} />
                  )}
                </ListItemIcon>
                <ListItemIcon sx={{ minWidth: 22 }}>
                  {isOpen ? (
                    <FolderOpenOutlinedIcon
                      sx={{ fontSize: 16, color: "text.secondary" }}
                    />
                  ) : (
                    <FolderOutlinedIcon
                      sx={{ fontSize: 16, color: "text.secondary" }}
                    />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={node.name}
                  primaryTypographyProps={{
                    variant: "body2",
                    noWrap: true,
                    sx: { fontSize: "0.82rem", fontFamily: "var(--ifm-font-family-monospace)" },
                  }}
                />
              </ListItemButton>
              <Collapse in={isOpen} timeout="auto" unmountOnExit>
                <TreeBranch
                  nodes={node.children}
                  depth={depth + 1}
                  selectedPath={selectedPath}
                  expandedFolders={expandedFolders}
                  onSelectFile={onSelectFile}
                  onToggleFolder={onToggleFolder}
                />
              </Collapse>
            </React.Fragment>
          );
        }

        const isSelected = node.fullPath === selectedPath;
        return (
          <ListItemButton
            key={node.fullPath}
            selected={isSelected}
            onClick={() => onSelectFile(node.fullPath)}
            sx={{
              pl: 1 + depth * 1.5 + 2.5,
              pr: 1,
              py: 0.4,
              minHeight: 30,
            }}
          >
            <ListItemIcon sx={{ minWidth: 22 }}>
              <InsertDriveFileOutlinedIcon
                sx={{
                  fontSize: 15,
                  color: isSelected ? "primary.main" : "text.secondary",
                }}
              />
            </ListItemIcon>
            <ListItemText
              primary={node.name}
              primaryTypographyProps={{
                variant: "body2",
                noWrap: true,
                sx: {
                  fontSize: "0.82rem",
                  fontFamily: "var(--ifm-font-family-monospace)",
                  fontWeight: isSelected ? 600 : 400,
                },
              }}
            />
          </ListItemButton>
        );
      })}
    </List>
  );
}

export default function BlockCodeExplorer({
  block,
  height = 560,
}: BlockCodeExplorerProps) {
  const { colorMode } = useColorMode();

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: colorMode === "dark" ? "dark" : "light",
        },
      }),
    [colorMode]
  );

  const normalizedFiles = useMemo<NormalizedFile[]>(
    () =>
      (block?.files ?? []).map((f) => {
        const displayPath = normalizePath(f);
        return {
          displayPath,
          content: f.content ?? "",
          language: getLanguageFromPath(displayPath),
        };
      }),
    [block]
  );

  const { roots, folderPaths } = useMemo(
    () => buildFileTree(normalizedFiles),
    [normalizedFiles]
  );

  const [selectedPath, setSelectedPath] = useState<string>(
    () => normalizedFiles[0]?.displayPath ?? ""
  );
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    () => new Set(folderPaths)
  );

  const activeFile = useMemo(
    () =>
      normalizedFiles.find((f) => f.displayPath === selectedPath) ??
      normalizedFiles[0],
    [normalizedFiles, selectedPath]
  );

  const handleToggleFolder = (folderPath: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderPath)) {
        next.delete(folderPath);
      } else {
        next.add(folderPath);
      }
      return next;
    });
  };

  if (!activeFile) {
    return null;
  }

  return (
    <ThemeProvider theme={muiTheme}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          height: { xs: "auto", md: height },
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          overflow: "hidden",
          bgcolor: "background.paper",
          mb: 3,
        }}
      >
        {/* Left file tree sidebar */}
        <Box
          sx={{
            width: { xs: "100%", md: 270 },
            flexShrink: 0,
            borderRightWidth: { xs: 0, md: 1 },
            borderRightStyle: "solid",
            borderBottomWidth: { xs: 1, md: 0 },
            borderColor: "divider",
            display: "flex",
            flexDirection: "column",
            maxHeight: { xs: 240, md: "100%" },
          }}
        >
          <Stack
            sx={{
              px: 1.5,
              py: 1,
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: "action.hover",
              height: HEADER_HEIGHT,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                textTransform: "uppercase",
                color: "text.secondary",
              }}
            >
              Files ({normalizedFiles.length})
            </Typography>
          </Stack>
          <Box sx={{ overflowY: "auto", flex: 1, py: 0.5 }}>
            <TreeBranch
              nodes={roots}
              depth={0}
              selectedPath={activeFile.displayPath}
              expandedFolders={expandedFolders}
              onSelectFile={setSelectedPath}
              onToggleFolder={handleToggleFolder}
            />
          </Box>
        </Box>

        {/* Right code viewer */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <Stack
            sx={{
              px: 2,
              py: 1,
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: "action.hover",
              height: HEADER_HEIGHT,
            }}
          >
            <Typography
              variant="caption"
              noWrap
              sx={{
                display: "block",
                fontFamily: "var(--ifm-font-family-monospace)",
                color: "text.secondary",
              }}
            >
              {activeFile.displayPath}
            </Typography>
          </Stack>
          <Box
            sx={{
              flex: 1,
              overflow: "auto",
              "& > div": {
                margin: 0,
                borderRadius: 0,
                boxShadow: "none",
                minHeight: "100%",
              },
              "& pre": {
                margin: 0,
                borderRadius: 0,
              },
            }}
          >
            <CodeBlock language={activeFile.language} showLineNumbers>
              {activeFile.content.trimEnd()}
            </CodeBlock>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
