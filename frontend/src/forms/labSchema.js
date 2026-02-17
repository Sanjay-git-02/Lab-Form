import * as yup from "yup";

export const labSchema = yup.object().shape({
  lab: yup.object().shape({
    labName: yup.string().required("Lab Name is required"),
    department: yup.string().required("Department is required"),
    location: yup.string().required("Location is required"),
    roomNumber: yup.string().required("Room Number is required"),
    incharge: yup.string().required("Lab Incharge is required"),

    equipment: yup.array().of(
      yup.object().shape({
        name: yup.string().required("Equipment name is required"),
        quantity: yup
          .number()
          .typeError("Quantity must be a number")
          .min(1, "Quantity must be at least 1")
          .required("Quantity is required"),
      })
    ),

    capacity: yup
      .number()
      .typeError("Capacity must be a number")
      .min(1, "Capacity must be at least 1")
      .required("Capacity is required"),
    bookingRequired: yup.boolean(),

    researchAreas: yup
      .array()
      .of(yup.string())
      .min(1, "At least one research area is required"),
    primaryFocus: yup.string().required("Primary research focus is required"),

    externalUsersAllowed: yup.boolean(),
    rentalAvailable: yup.boolean(),
    hourlyRate: yup.string().when("rentalAvailable", {
      is: true,
      then: (schema) =>
        schema.required("Hourly Rate is required when rental is available"),
    }),
    minBookingDuration: yup.string().when("rentalAvailable", {
      is: true,
      then: (schema) =>
        schema.required("Minimum booking duration is required"),
    }),
    studentDiscount: yup.boolean(),
    insuranceRequired: yup.boolean(),
    rentalTerms: yup.string().when("rentalAvailable", {
      is: true,
      then: (schema) =>
        schema.required("Rental terms are required when rental is available"),
    }),
  }),
});