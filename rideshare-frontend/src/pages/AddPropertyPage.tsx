import React from "react";
import PropertyForm from "../components/PropertyForm";


const AddPropertyPage: React.FC = () => {
  return (
    <div className="container mt-4">
      <h2>Add New Property</h2>
      <PropertyForm />
    </div>
  );
};

export default AddPropertyPage;
