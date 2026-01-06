import { Paper, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

type Props = {
  onClick: () => void;
};

export const AddColumnButton = ({ onClick }: Props) => {
  return (
    <Paper
      variant="outlined"
      sx={{
        width: 60,
        height: 60,
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "0 0 60px",
      }}
    >
      <IconButton onClick={onClick}>
        <AddIcon />
      </IconButton>
    </Paper>
  );
};
