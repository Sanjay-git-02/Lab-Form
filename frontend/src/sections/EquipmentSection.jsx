import {
  Grid,
  Typography,
  TextField,
  MenuItem,
  Button,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import { OuterBox, InnerBox } from "../components/FormLayoutBoxes";

const equipmentOptions = ["Microscope", "3D Printer", "GPU Server"];
const conditionOptions = ["New", "Good", "Needs Maintenance"];

const LabEquipmentSection = ({ formData, setFormData }) => {
  const handleChange = (index, field) => (event) => {
    const updated = [...formData.lab.equipment];
    updated[index][field] = event.target.value;

    setFormData((prev) => ({
      ...prev,
      lab: { ...prev.lab, equipment: updated },
    }));
  };

  const addEquipment = () => {
    setFormData((prev) => ({
      ...prev,
      lab: {
        ...prev.lab,
        equipment: [
          ...prev.lab.equipment,
          {
            name: "",
            quantity: 1,
            condition: "",
            lastMaintenance: "",
            restrictions: "",
          },
        ],
      },
    }));
  };

  const removeEquipment = (index) => {
    const updated = formData.lab.equipment.filter((_, i) => i !== index);

    setFormData((prev) => ({
      ...prev,
      lab: { ...prev.lab, equipment: updated },
    }));
  };

  return (
    <OuterBox>
      <InnerBox>
        <Typography variant="h6" fontWeight={600} sx={{ pl: 1 }}>
          Equipment Details
        </Typography>
      </InnerBox>

      <Grid container>
        {formData.lab.equipment.map((item, index) => (
          <>
            <Grid size={6} sx={{ p: 2 }}>
              <TextField
                select
                fullWidth
                label="Equipment"
                value={item.name}
                onChange={handleChange(index, "name")}
              >
                {equipmentOptions.map((e) => (
                  <MenuItem key={e} value={e}>
                    {e}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={3} sx={{ p: 2 }}>
              <TextField
                fullWidth
                type="number"
                label="Quantity"
                value={item.quantity}
                onChange={handleChange(index, "quantity")}
              />
            </Grid>

            <Grid size={3} sx={{ p: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Condition</InputLabel>
                <Select
                  value={item.condition || ""}
                  onChange={handleChange(index, "condition")}
                >
                  {conditionOptions.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={6} sx={{ p: 2 }}>
              <TextField
                fullWidth
                type="date"
                label="Last Maintenance"
                InputLabelProps={{ shrink: true }}
                value={item.lastMaintenance || ""}
                onChange={handleChange(index, "lastMaintenance")}
              />
            </Grid>

            <Grid size={6} sx={{ p: 2 }}>
              <TextField
                fullWidth
                multiline
                label="Usage Restrictions"
                value={item.restrictions || ""}
                onChange={handleChange(index, "restrictions")}
              />
            </Grid>

            <Grid size={12} sx={{ p: 2 }}>
              <Button color="error" onClick={() => removeEquipment(index)}>
                Remove
              </Button>
            </Grid>
          </>
        ))}

        <Grid size={12} sx={{ p: 2 }}>
          <Button onClick={addEquipment}>+ Add Equipment</Button>
        </Grid>
      </Grid>
    </OuterBox>
  );
};

export default LabEquipmentSection;
