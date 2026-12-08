
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  MenuItem,
} from "@mui/material";

import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const View = () => {
  const [movieData, setMovieData] = useState([]);
  const [genre, setGenre] = useState("All");

  const navigate = useNavigate();

  const getMovies = async () => {
    try {
      const apiResponse = await axios.get(
        "  https://moviebe-947t.onrender.com/movie"
      );

      setMovieData(apiResponse.data);
    } catch (error) {
      toast.error("Failed to Get Movies");
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  const deleteMovie = async (id) => {
    try {
      await axios.delete(
        `  https://moviebe-947t.onrender.com/movie/${id}`
      );

      toast.success("Movie Deleted Successfully");

      getMovies();
    } catch (error) {
      toast.error("Failed to Delete");
    }
  };

  const filteredMovies = movieData.filter((movie) => {
    return genre === "All" || movie.genre === genre;
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, pink, white)",
        p: 4,
      }}
    >
      <Typography
        variant="h4"
        color="white"
        fontWeight="bold"
        mb={3}
      >
        Movie Collection
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <TextField
          select
          label="Filter Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          sx={{
            width: 200,
            backgroundColor: "white",
            borderRadius: 1,
          }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Action">Action</MenuItem>
          <MenuItem value="Comedy">Comedy</MenuItem>
          <MenuItem value="Thriller">Thriller</MenuItem>
          <MenuItem value="Romance">Romance</MenuItem>
          <MenuItem value="Horror">Horror</MenuItem>
          <MenuItem value="Drama">Drama</MenuItem>
        </TextField>

        <Button
          variant="contained"
          onClick={() => navigate("/")}
        >
          Add Movie
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Movie Name</TableCell>
              <TableCell>Director</TableCell>
              <TableCell>Genre</TableCell>
              <TableCell>Release Year</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredMovies.map((movie) => (
              <TableRow key={movie.id}>
                <TableCell>{movie.movieName}</TableCell>
                <TableCell>{movie.director}</TableCell>
                <TableCell>{movie.genre}</TableCell>
                <TableCell>{movie.releaseYear}</TableCell>
                <TableCell>{movie.rating}</TableCell>

                <TableCell>
                  <Button
                    color="primary"
                    onClick={() =>
                      navigate(`/edit/${movie.id}`)
                    }
                  >
                    Edit
                  </Button>

                  <Button
                    color="error"
                    onClick={() => deleteMovie(movie.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default View;
