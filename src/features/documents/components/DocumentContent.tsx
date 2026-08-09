import { Box, Divider, Link, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./DocumentContent.styles";

interface Props {
  content: string;
  compact?: boolean;
}

const renderInline = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`"))
      return (
        <Box key={index} component="code" sx={componentStyles.root}>
          {part.slice(1, -1)}
        </Box>
      );
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <Link key={index} href={link[2]} target="_blank" rel="noreferrer">
          {link[1]}
        </Link>
      );
    return part;
  });
};

export const DocumentContent = ({ content, compact = false }: Props) => {
  const { t } = useTranslation(NAMESPACES.documents);
  if (!content.trim())
    return (
      <Typography color="text.secondary">{t("editor.emptyContent")}</Typography>
    );
  const lines = content.split("\n");
  return (
    <Box sx={componentStyles.emptyContentContainer}>
      {lines.slice(0, compact ? 6 : undefined).map((line, index) => {
        if (line === "---")
          return <Divider key={index} sx={componentStyles.sectionDivider} />;
        if (line.startsWith("### "))
          return (
            <Typography
              key={index}
              variant="h6"
              fontWeight={800}
              mt={2.5}
              mb={1}
            >
              {renderInline(line.slice(4))}
            </Typography>
          );
        if (line.startsWith("## "))
          return (
            <Typography key={index} variant="h5" fontWeight={850} mt={3} mb={1}>
              {renderInline(line.slice(3))}
            </Typography>
          );
        if (line.startsWith("# "))
          return (
            <Typography
              key={index}
              variant="h4"
              fontWeight={900}
              mt={3}
              mb={1.25}
            >
              {renderInline(line.slice(2))}
            </Typography>
          );
        if (line.startsWith("- ") || line.startsWith("* "))
          return (
            <Typography
              key={index}
              component="div"
              sx={componentStyles.primaryDescriptionText}
            >
              <Box component="span" color="primary.main">
                •
              </Box>
              <span>{renderInline(line.slice(2))}</span>
            </Typography>
          );
        if (line.startsWith("> "))
          return (
            <Typography
              key={index}
              component="blockquote"
              sx={componentStyles.descriptionText}
            >
              {renderInline(line.slice(2))}
            </Typography>
          );
        return (
          <Typography
            key={index}
            sx={{
              minHeight: line ? "auto" : 12,
              my: line ? 0.75 : 0,
              lineHeight: 1.8,
            }}
          >
            {renderInline(line)}
          </Typography>
        );
      })}
      {compact && lines.length > 6 && (
        <Typography color="text.secondary">…</Typography>
      )}
    </Box>
  );
};
