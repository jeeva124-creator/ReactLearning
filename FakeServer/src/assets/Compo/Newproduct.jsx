import { Paper, TextField, Typography, Grid, Button } from "@mui/material";
import { useState } from "react";

function Newproduct() {
  const paperstyle = {
    padding: 20,
    width: "600px",
    margin: "20px auto",
  };

    let [newproduct, setNewproduct] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        rating: {
        rate: 0,
        count: 0,
        },
    });
  


let handilchange = (e) => {
  const { name, value } = e.target;

  if (name.startsWith("rating.")) {
    const fieldname = name.split(".")[1];

    setNewproduct((prev) => ({
      ...prev,
      rating: {
        ...prev.rating,
        [fieldname]: value
      }
    }));
  } else {
    setNewproduct((prev) => ({
      ...prev,
      [name]: value
    }));
  }
};
let handleUpdate = (e) => {
  e.preventDefault();

  fetch("http://localhost:4000/products", {
    method: "put",
    headers: {
      "Content-Type": "application/json" 
    },
    body: JSON.stringify({
      ...newproduct,
      newproduct
    }),      
  })
    .then((res) => res.json())
    .then((data) => {
    
    
      
      // reset form after successful create
      setNewproduct({
        
        title: "",
        price: "",
        category: "",
          image: "",
        rating: {
          rate: 0,
          count: 0,
        },
      });
    });
};




  return (
    <Paper elevation={10} style={paperstyle}>
      <Typography variant="h4" align="center">
        New product component
      </Typography>

      <Grid component="form" style={{ display: "grid", gap: "20px" }} onSubmit={handleUpdate}>
        <Grid container spacing={2}>
          <TextField
            fullWidth
            label="Title"
            variant="outlined"
            name="title"
            value={newproduct.title}
            onChange={handilchange}
          />
          {/* <TextField fullWidth label="Price" variant="outlined" name="price" value={newproduct.price} /> */}
          <TextField
            fullWidth
            label="Category"
            variant="outlined"
            name="category"
            value={newproduct.category}
            onChange={handilchange}
          />
        </Grid>

        <Grid container spacing={2}>
          <Grid size={6}>
            <TextField
              type="number"
              label="Count"
              variant="outlined"
              name="rating.count"
              value={newproduct.rating.count}
              onChange={handilchange}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              label="Rate"
              variant="outlined"
              name="rating.rate"
              type="number"
              value={newproduct.rating.rate}
              onChange={handilchange}
            />
          </Grid>
        </Grid>

        <Button type="submit" variant="contained" >Add</Button>
      </Grid>


    </Paper>

   
  );
}

export default Newproduct;
