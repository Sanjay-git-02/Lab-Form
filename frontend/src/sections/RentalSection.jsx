import {
  Grid,
  Typography,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
} from "@mui/material";
import { OuterBox, InnerBox } from "../components/FormLayoutBoxes";

const LabRentalSection = ({ formData, setFormData }) => {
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
          Rental & External Access
        </Typography>
      </InnerBox>

      <Grid container>
        <Grid size={6} sx={{ p: 2 }}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.lab.externalUsersAllowed || false}
                onChange={handleChange("externalUsersAllowed")}
              />
            }
            label="External Users Allowed"
          />
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.lab.rentalAvailable || false}
                onChange={handleChange("rentalAvailable")}
              />
            }
            label="Rental Available"
          />
        </Grid>

        {formData.lab.rentalAvailable && (
          <>
            <Grid size={12} sx={{ p: 2 }}>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="subtitle1" fontWeight={500}>
                Rental Details
              </Typography>
            </Grid>

            <Grid size={6} sx={{ p: 2 }}>
              <TextField
                fullWidth
                type="number"
                label="Hourly Rate"
                value={formData.lab.hourlyRate || ""}
                onChange={handleChange("hourlyRate")}
              />
            </Grid>

            <Grid size={6} sx={{ p: 2 }}>
              <TextField
                fullWidth
                type="number"
                label="Minimum Booking Duration (hrs)"
                value={formData.lab.minBookingDuration || ""}
                onChange={handleChange("minBookingDuration")}
              />
            </Grid>

            <Grid size={6} sx={{ p: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.lab.studentDiscount || false}
                    onChange={handleChange("studentDiscount")}
                  />
                }
                label="Student Discount Available"
              />
            </Grid>

            <Grid size={6} sx={{ p: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.lab.insuranceRequired || false}
                    onChange={handleChange("insuranceRequired")}
                  />
                }
                label="Insurance Required"
              />
            </Grid>

            <Grid size={12} sx={{ p: 2 }}>
              <TextField
                fullWidth
                multiline
                label="Rental Terms & Conditions"
                value={formData.lab.rentalTerms || ""}
                onChange={handleChange("rentalTerms")}
              />
            </Grid>
          </>
        )}
      </Grid>
    </OuterBox>
  );
};

export default LabRentalSection;