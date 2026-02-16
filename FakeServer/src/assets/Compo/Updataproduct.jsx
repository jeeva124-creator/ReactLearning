import { useEffect, useState } from "react";
import { Button, Grid, Paper, TextField, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Updataproduct() {
  const { id } = useParams();

  const [Updateproduct, setUpdateproduct] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
    rating: {
      rate: "",
      count: "",
    },
  });

  useEffect(() => {
    axios
      .get(`http://localhost:4000/products/${id}`)
      .then((res) => setUpdateproduct(res.data));
  }, [id]);
 let navegation = useNavigate()

  const handilchange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("rating.")) {
      const field = name.split(".")[1];
      setUpdateproduct((prev) => ({
        ...prev,
        rating: {
          ...prev.rating,
          [field]: value,
        },
      }));
    } else {
      setUpdateproduct((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleUpdate= (e) => {
    e.preventDefault();

    fetch(`http://localhost:4000/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Updateproduct)
      .then(
        alert("product updated successfully"),

        navegation("/Productitem")

      )
    });
  };

  return (
    <Paper elevation={10} style={{ padding: 20, width: 600, margin: "20px auto" }}>
      <Typography variant="h4" align="center">
        Update product
      </Typography>

      <Grid component="form" onSubmit={handleUpdate} style={{ gap: 20 }}>
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={Updateproduct.title}
          onChange={handilchange}
        />

        <TextField
          fullWidth
          label="Category"
          name="category"
          value={Updateproduct.category}
          onChange={handilchange}
        />

        <TextField
          label="Count"
          name="rating.count"
          value={Updateproduct.rating.count}
          onChange={handilchange}
        />

        <TextField
          label="Rate"
          name="rating.rate"
          value={Updateproduct.rating.rate}
          onChange={handilchange}
        />

        <Button type="submit" variant="contained" color="success">
          Save
        </Button>
      </Grid>
    </Paper>
  );
}

export default Updataproduct;
