
import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Paper
} from "@mui/material";

import { MdMovie, MdSave } from "react-icons/md";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Add = () => {

  const [movieData, setMovieData] = useState({
    movieName: "",
    director: "",
    genre: "",
    releaseYear: "",
    rating: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setMovieData({
      ...movieData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("  https://moviebe-947t.onrender.com/movie", movieData);

      toast.success("Movie Added Successfully");

      navigate("/movies");

    } catch (error) {
      console.log(error);
      toast.error("Failed to Add Movie");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3
      }}
    >

      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: "650px",
          p: 4,
          borderRadius: 4,
          backgroundColor: "pink",
          color: "white"
        }}
      >

        <Box sx={{ textAlign: "center", mb: 4 }}>

          <MdMovie size={55} color="purple" />

          <Typography variant="h4" fontWeight="bold" mt={1}>
            Movie Collection
          </Typography>

          <Typography color="gray" mt={1}>
            Add Your Favourite Movie
          </Typography>

        </Box>

        <form onSubmit={handleSubmit}>

          <TextField
            fullWidth
            label="Movie Name"
            name="movieName"
            value={movieData.movieName}
            onChange={handleChange}
            margin="normal"
            required
            sx={{
              "& .MuiInputLabel-root": { color: "gray" },
              "& .MuiOutlinedInput-root": {
                color: "white",
                "& fieldset": { borderColor: "gray" },
                "&:hover fieldset": { borderColor: "purple" }
              }
            }}
          />

          <TextField
            fullWidth
            label="Director"
            name="director"
            value={movieData.director}
            onChange={handleChange}
            margin="normal"
            required
            sx={{
              "& .MuiInputLabel-root": { color: "gray" },
              "& .MuiOutlinedInput-root": {
                color: "white",
                "& fieldset": { borderColor: "gray" },
                "&:hover fieldset": { borderColor: "purple" }
              }
            }}
          />

          <TextField
            select
            fullWidth
            label="Genre"
            name="genre"
            value={movieData.genre}
            onChange={handleChange}
            margin="normal"
            required
            sx={{
              "& .MuiInputLabel-root": { color: "gray" },
              "& .MuiOutlinedInput-root": {
                color: "white",
                "& fieldset": { borderColor: "gray" }
              },
              "& .MuiSvgIcon-root": { color: "white" }
            }}
          >
            <MenuItem value="Action">Action</MenuItem>
            <MenuItem value="Comedy">Comedy</MenuItem>
            <MenuItem value="Thriller">Thriller</MenuItem>
            <MenuItem value="Romance">Romance</MenuItem>
            <MenuItem value="Horror">Horror</MenuItem>
            <MenuItem value="Drama">Drama</MenuItem>
          </TextField>

          <TextField
            fullWidth
            label="Release Year"
            name="releaseYear"
            value={movieData.releaseYear}
            onChange={handleChange}
            margin="normal"
            required
            sx={{
              "& .MuiInputLabel-root": { color: "gray" },
              "& .MuiOutlinedInput-root": {
                color: "white",
                "& fieldset": { borderColor: "gray" }
              }
            }}
          />

          <TextField
            fullWidth
            label="Rating"
            name="rating"
            value={movieData.rating}
            onChange={handleChange}
            margin="normal"
            required
            sx={{
              "& .MuiInputLabel-root": { color: "gray" },
              "& .MuiOutlinedInput-root": {
                color: "white",
                "& fieldset": { borderColor: "gray" }
              }
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            startIcon={<MdSave />}
            sx={{
              mt: 4,
              py: 1.5,
              backgroundColor: "purple",
              color: "black",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "purple"
              }
            }}
          >
            Add Movie
          </Button>

          <Button
            fullWidth
            onClick={() => navigate("/movies")}
            sx={{ mt: 2, color: "white" }}
          >
            View Movies
          </Button>

        </form>

      </Paper>

    </Box>
  );
};

export default Add;
