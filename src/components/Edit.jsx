
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Paper
} from "@mui/material";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const [movieData, setMovieData] = useState({
    movieName: "",
    director: "",
    genre: "",
    releaseYear: "",
    rating: ""
  });

  const navigate = useNavigate();
  const { id } = useParams();

  const getMovie = async () => {
    try {
      const result = await axios.get(
        `  https://moviebe-947t.onrender.com/movie/${id}`
      );
      setMovieData(result.data);
    } catch (error) {
      toast.error("Failed to Get Movie");
    }
  };

  useEffect(() => {
    getMovie();
  }, []);

  const handleChange = (e) => {
    setMovieData({
      ...movieData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `  https://moviebe-947t.onrender.com/movie/${id}`,
        movieData
      );

      toast.success("Movie Updated Successfully");
      navigate("/movies");
    } catch (error) {
      toast.error("Failed to Update Movie");
    }
  };

  return (
    <Box sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, pink, white)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      p: 3
    }}>
      <Paper elevation={10} sx={{
        width: "100%",
        maxWidth: "650px",
        p: 4,
        borderRadius: 4,
        backgroundColor: "pink",
        color: "white"
      }}>
        <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
          Edit Movie
        </Typography>

        <form onSubmit={handleUpdate}>
          <TextField
            fullWidth
            label="Movie Name"
            name="movieName"
            value={movieData.movieName}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Director"
            name="director"
            value={movieData.director}
            onChange={handleChange}
            margin="normal"
            required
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
          />

          <TextField
            fullWidth
            label="Rating"
            name="rating"
            value={movieData.rating}
            onChange={handleChange}
            margin="normal"
            required
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, py: 1.5 }}
          >
            Update Movie
          </Button>

          <Button 
            fullWidth
            onClick={() => navigate("/movies")}
            sx={{ mt: 2, color: "green" }}
          >
            Back to Movies
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Edit;
