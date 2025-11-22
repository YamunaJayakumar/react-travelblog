import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Box } from '@mui/material';

import { FaArrowRight } from "react-icons/fa"
function BlogCard({ blog }) {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate(`/userform/${blog.id}/view`);
  };

  return (
    <Box sx={{ margin: '1rem' }}>
      <Card sx={{ maxWidth: 345,height: 350 }}>
        <CardMedia
          sx={{ height: 200 }}
          image='https://images.stockcake.com/public/2/1/0/210f65eb-7796-4e52-8c4c-ced5999d3f19_large/serene-balloon-flight-stockcake.jpg'          
        />
        <CardContent>
          <Typography gutterBottom variant="h5">{blog?.title}</Typography>   
        </CardContent>
        <CardActions>
          <Button onClick={handleReadMore} size="large"style={{color:'#3e3425ff'}}>Read More<FaArrowRight /></Button>
        </CardActions>
      </Card>
    </Box>
  );
}

export default BlogCard;
