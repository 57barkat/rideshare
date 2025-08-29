import React, { useState } from "react";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";
import { useDispatch } from "react-redux";
 
import MapSelector from "./MapSelector";
import type { AppDispatch } from "../store/store";
import { createPropertyThunk, uploadImagesThunk } from "../store/propertySlice";

const PropertyForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    property_type: "house",
    purpose: "rent",
    price: "",
    currency: "USD",
    bedrooms: "",
    bathrooms: "",
    area_sqft: "",
    furnished: false,
    available_from: "",
    latitude: null as number | null,
    longitude: null as number | null,
  });

  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target;
    const { name, value, type } = target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" && "checked" in target ? (target as HTMLInputElement).checked : value,
    });
  };


  const handleLocationSelect = (lat: number, lng: number) => {
    setFormData({ ...formData, latitude: lat, longitude: lng });
  };

  const validateForm = () => {
    if (!formData.title || !formData.description || !formData.price) return false;
    if (!formData.latitude || !formData.longitude) return false;
    if (files.length === 0) return false;
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      setError("Please fill all required fields and select location & images.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      // 1️⃣ Create property
      const property = await dispatch(createPropertyThunk(formData)).unwrap() as { id: string };

      // 2️⃣ Upload images
      await dispatch(uploadImagesThunk({ propertyId: Number(property.id), images: files })).unwrap();

      alert("Property created successfully!");
      setFormData({
        title: "",
        description: "",
        property_type: "house",
        purpose: "rent",
        price: "",
        currency: "USD",
        bedrooms: "",
        bathrooms: "",
        area_sqft: "",
        furnished: false,
        available_from: "",
        latitude: null,
        longitude: null,
      });
      setFiles([]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col>
          <Form.Group controlId="title">
            <Form.Label>Title *</Form.Label>
            <Form.Control name="title" value={formData.title} onChange={handleChange} required />
          </Form.Group>
        </Col>
        <Col>
          <Form.Group controlId="price">
            <Form.Label>Price *</Form.Label>
            <Form.Control name="price" type="number" value={formData.price} onChange={handleChange} required />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group controlId="description">
        <Form.Label>Description *</Form.Label>
        <Form.Control as="textarea" name="description" value={formData.description} onChange={handleChange} required />
      </Form.Group>

      <Row>
        <Col>
          <Form.Group controlId="property_type">
            <Form.Label>Type *</Form.Label>
            <Form.Select name="property_type" value={formData.property_type} onChange={handleChange}>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="shop">Shop</option>
              <option value="office">Office</option>
              <option value="land">Land</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col>
          <Form.Group controlId="purpose">
            <Form.Label>Purpose *</Form.Label>
            <Form.Select name="purpose" value={formData.purpose} onChange={handleChange}>
              <option value="rent">Rent</option>
              <option value="sale">Sale</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col>
          <Form.Group controlId="bedrooms">
            <Form.Label>Bedrooms</Form.Label>
            <Form.Control name="bedrooms" type="number" value={formData.bedrooms} onChange={handleChange} />
          </Form.Group>
        </Col>
        <Col>
          <Form.Group controlId="bathrooms">
            <Form.Label>Bathrooms</Form.Label>
            <Form.Control name="bathrooms" type="number" value={formData.bathrooms} onChange={handleChange} />
          </Form.Group>
        </Col>
        <Col>
          <Form.Group controlId="area_sqft">
            <Form.Label>Area (sqft)</Form.Label>
            <Form.Control name="area_sqft" type="number" value={formData.area_sqft} onChange={handleChange} />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group controlId="furnished">
        <Form.Check type="checkbox" label="Furnished" name="furnished" checked={formData.furnished} onChange={handleChange} />
      </Form.Group>

      <Form.Group controlId="available_from">
        <Form.Label>Available From</Form.Label>
        <Form.Control type="date" name="available_from" value={formData.available_from} onChange={handleChange} />
      </Form.Group>

      <Form.Group>
        <Form.Label>Select Location *</Form.Label>
        <MapSelector setLocation={handleLocationSelect} />
      </Form.Group>

      <Form.Group>
        <Form.Label>Upload Images *</Form.Label>
        <Form.Control
          type="file"
          multiple
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setFiles(Array.from(e.target.files || []))
          }
        />
      </Form.Group>

      <Button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Property"}
      </Button>
    </Form>
  );
};

export default PropertyForm;
