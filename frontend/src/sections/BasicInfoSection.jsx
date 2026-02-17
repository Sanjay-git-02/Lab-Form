import {
  Grid,
  Typography,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import { OuterBox, InnerBox } from "../components/FormLayoutBoxes";

const departments = ["AI", "Biotech", "Robotics"];
const locations = ["Block A", "Block B"];
const staff = ["Dr. Kumar", "Dr. Priya"];

const LabBasicInfoSection = ({ formData, setFormData }) => {
  const handleChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      lab: { ...prev.lab, [field]: event.target.value },
    }));
  };

  return (
    <OuterBox>
      <InnerBox>
        <Typography variant="h6" fontWeight={600} sx={{pl:1}}>
          Basic Information
        </Typography>
      </InnerBox>

      <Grid container>
        <Grid size={12} sx={{ p: 2 }}>
          <TextField
            fullWidth
            label="Lab Name"
            value={formData.lab.labName}
            onChange={handleChange("labName")}
          />
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Department</InputLabel>
            <Select
              value={formData.lab.department}
              onChange={handleChange("department")}
            >
              {departments.map((d) => (
                <MenuItem key={d} value={d}>{d}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Location</InputLabel>
            <Select
              value={formData.lab.location}
              onChange={handleChange("location")}
            >
              {locations.map((l) => (
                <MenuItem key={l} value={l}>{l}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <TextField
            fullWidth
            label="Room Number"
            value={formData.lab.roomNumber}
            onChange={handleChange("roomNumber")}
          />
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Lab Incharge</InputLabel>
            <Select
              value={formData.lab.incharge}
              onChange={handleChange("incharge")}
            >
              {staff.map((s) => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </OuterBox>
  );
};

export default LabBasicInfoSection;