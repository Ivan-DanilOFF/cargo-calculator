import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
} from "@mui/material";
import { useRef } from "react";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from '@mui/icons-material/Send';

export const CustomModal = ({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const handleDialogEntered = () => {
    closeButtonRef.current?.focus();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        transition: {
          onEntered: handleDialogEntered,
        },
      }}
    >
      <DialogTitle>
        Форма обратной связи
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, pt: 1 }}>
          <TextField
            name="organization"
            label="Наименование организации"
            placeholder="ООО 'Ромашка'"
            // value={formData.organization}
            // onChange={handleChange}
            // onKeyPress={handleKeyPress}
            // error={!!errors.organization}
            // helperText={errors.organization}
            fullWidth
            required
            autoFocus
            variant="outlined"
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />

          <TextField
            name="phone"
            label="Телефон"
            placeholder="+7 (999) 123-45-67"
            // value={formData.phone}
            // onChange={handleChange}
            // onKeyPress={handleKeyPress}
            // error={!!errors.phone}
            // helperText={errors.phone || "Например: +7 (999) 123-45-67"}
            fullWidth
            required
            variant="outlined"
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2, pt: 0 }}>
        <Button onClick={handleClose} 
        //disabled={isSubmitting}
        >
          Отмена
        </Button>
        <Button
          //onClick={handleSubmit}
          variant="contained"
          //disabled={isSubmitting || submitSuccess}
          endIcon={<SendIcon />}
        >
          Отправить
          {/* {isSubmitting ? "Отправка..." : "Отправить"} */}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
