import { Box, Button, Typography } from "@mui/material";
import { useState } from "react";

import LabBasicInfoSection from "../sections/BasicInfoSection"
import LabEquipmentSection from "../sections/EquipmentSection";
import LabCapacitySection from "../sections/CapacitySection"
import LabResearchSection from "../sections/ResearchSection";
import LabRentalSection from "../sections/RentalSection";

const LabFormLayout = () => {

  const [formData, setFormData] = useState({
    lab: {
      labName: "",
      department: "",
      location: "",
      roomNumber: "",
      incharge: "",
      equipment: [{ name: "", quantity: 1 }],
      capacity: "",
      bookingRequired: false,
      researchAreas: [],
      externalUsersAllowed: false,
      rentalAvailable: false,
      hourlyRate: "",
    },
  });

  const handleSubmit = () => {
    console.log("Lab Data:", formData);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Box>
        <Typography variant="h5" sx={{fontWeight:600,color:'#1E4A28',letterSpacing:'2px',textAlign:'center',mb:5}}>
          Lab Form
        </Typography>
      </Box>
      <LabBasicInfoSection formData={formData} setFormData={setFormData} />
      <LabEquipmentSection formData={formData} setFormData={setFormData} />
      <LabCapacitySection formData={formData} setFormData={setFormData} />
      <LabResearchSection formData={formData} setFormData={setFormData} />
      <LabRentalSection formData={formData} setFormData={setFormData} />

      <Box textAlign="right">
        <Button variant="contained" onClick={handleSubmit} sx={{backgroundColor:'#1E4A28'}}>
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default LabFormLayout;
