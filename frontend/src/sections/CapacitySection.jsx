import {
  Grid,
  Typography,
  TextField,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { OuterBox, InnerBox } from "../components/FormLayoutBoxes";

const LabCapacitySection = ({ formData, setFormData }) => {
  const handleChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setFormData((prev) => ({
      ...prev,
      lab: { ...prev.lab, [field]: value },
    }));
  };

  return (
    <OuterBox>
      <InnerBox>
        <Typography variant="h6" fontWeight={600} sx={{pl:1}}>
          Capacity & Booking
        </Typography>
      </InnerBox>

      <Grid container>

        <Grid size={6} sx={{ p: 2 }}>
          <TextField
            fullWidth
            type="number"
            label="Maximum Capacity"
            value={formData.lab.capacity || ""}
            onChange={handleChange("capacity")}
          />
        </Grid>


        <Grid size={6} sx={{ p: 2 }}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.lab.bookingRequired || false}
                onChange={handleChange("bookingRequired")}
              />
            }
            label="Booking Required"
          />
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <TextField
            fullWidth
            type="number"
            label="Available Workstations"
            value={formData.lab.workstations || ""}
            onChange={handleChange("workstations")}
          />
        </Grid>


        <Grid size={6} sx={{ p: 2 }}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.lab.trainingRequired || false}
                onChange={handleChange("trainingRequired")}
              />
            }
            label="Safety Training Required"
          />
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <TextField
            fullWidth
            type="number"
            label="Booking Window (days in advance)"
            value={formData.lab.bookingWindow || ""}
            onChange={handleChange("bookingWindow")}
          />
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <TextField
            fullWidth
            multiline
            label="Peak Hours"
            placeholder="e.g. 10 AM - 2 PM"
            value={formData.lab.peakHours || ""}
            onChange={handleChange("peakHours")}
          />
        </Grid>
      </Grid>
    </OuterBox>
  );
};

export default LabCapacitySection;