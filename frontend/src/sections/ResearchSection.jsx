import {
  Grid,
  Typography,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  MenuItem,
  Chip,
  Box,
  TextField,
} from "@mui/material";
import { OuterBox, InnerBox } from "../components/FormLayoutBoxes";

const researchOptions = ["AI", "Biotech", "Robotics"];
const fundingSources = ["Government", "Private", "University Grant"];

const LabResearchSection = ({ formData, setFormData }) => {
  const handleChange = (event) => {
    const value = event.target.value;
    setFormData((prev) => ({
      ...prev,
      lab: { ...prev.lab, researchAreas: value },
    }));
  };

  const handleDelete = (valueToDelete) => {
    const updated = formData.lab.researchAreas.filter(
      (item) => item !== valueToDelete
    );

    setFormData((prev) => ({
      ...prev,
      lab: { ...prev.lab, researchAreas: updated },
    }));
  };

  const handleFieldChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      lab: { ...prev.lab, [field]: event.target.value },
    }));
  };

  return (
    <OuterBox>
      <InnerBox>
        <Typography variant="h6" fontWeight={600} sx={{pl:1}}>
          Research Areas
        </Typography>
      </InnerBox>

      <Grid container>
        <Grid size={12} sx={{ p: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Research Areas</InputLabel>
            <Select
              multiple
              value={formData.lab.researchAreas}
              onChange={handleChange}
              input={<OutlinedInput label="Research Areas" />}
              renderValue={(selected) => (
                <Box sx={{ display: "flex", gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip
                      key={value}
                      label={value}
                      onDelete={() => handleDelete(value)}
                      onMouseDown={(e) => e.stopPropagation()}
                    />
                  ))}
                </Box>
              )}
            >
              {researchOptions.map((area) => (
                <MenuItem key={area} value={area}>
                  {area}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <TextField
            fullWidth
            label="Primary Research Focus"
            value={formData.lab.primaryFocus || ""}
            onChange={handleFieldChange("primaryFocus")}
          />
        </Grid>

        <Grid size={6} sx={{ p: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Funding Source</InputLabel>
            <Select
              value={formData.lab.fundingSource || ""}
              onChange={handleFieldChange("fundingSource")}
            >
              {fundingSources.map((src) => (
                <MenuItem key={src} value={src}>
                  {src}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={12} sx={{ p: 2 }}>
          <TextField
            fullWidth
            multiline
            label="Collaborating Institutions"
            value={formData.lab.collaborators || ""}
            onChange={handleFieldChange("collaborators")}
          />
        </Grid>

        <Grid size={12} sx={{ p: 2 }}>
          <TextField
            fullWidth
            multiline
            label="Ongoing Projects"
            value={formData.lab.projects || ""}
            onChange={handleFieldChange("projects")}
          />
        </Grid>
      </Grid>
    </OuterBox>
  );
};

export default LabResearchSection;