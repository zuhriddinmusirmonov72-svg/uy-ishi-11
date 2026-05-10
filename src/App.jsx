import {
  AppBar, Toolbar, Typography, Button, Container, Grid, Box,
  Card, CardMedia, CardContent, TextField,
} from '@mui/material';
import fonRasm from './assets/fon.jpg';
import rasm1 from './assets/rasm1.png';
import rasm2 from './assets/rasm2.png';
import rasm3 from './assets/rasm3.png';
import rasm4 from './assets/rasm4.png';
import rasm5 from './assets/rasm5.png';
import rasm6 from './assets/rasm6.png';
import rasm7 from './assets/rasm7.png';
import rasm8 from './assets/rasm8.png';
import rasm9 from './assets/rasm9.png';
import rasmBeautify from './assets/rasm10.png'

const FurniturePage = () => {
  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f9f9f9' }}>

      <AppBar position="static" color="transparent" elevation={0} sx={{ py: 1 }}>
        <Container>
          <Toolbar>
            <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold', color: '#004c6d' }}>
              Furniture
            </Typography>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              {['Home', 'Services', 'Doctors', 'Products', 'Gallery'].map((item) => (
                <Button key={item} color="inherit" sx={{ mx: 1, textTransform: 'none' }}>{item}</Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Box sx={{ position: 'relative', height: '80vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <Container>
          <Grid container>
            <Grid item xs={12} md={6} sx={{ ml: 'auto' }}>
              <Box sx={{ bgcolor: '#dbe9f6', p: 5, borderRadius: 2, position: 'relative', zIndex: 2 }}>
                <Typography variant="overline" sx={{ letterSpacing: 2 }}>New Arrival</Typography>
                <Typography variant="h2" sx={{ fontWeight: 'bold', color: '#004c6d', my: 2 }}>
                  Discover Our <br /> New Collection
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: '#555' }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                </Typography>
                <Button variant="contained" sx={{ bgcolor: '#004c6d', px: 5, py: 1.5, borderRadius: 8 }}>
                  BUY NOW
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
        <Box component="img" src={fonRasm} sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, objectFit: 'cover' }} />
      </Box>

      <Box sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>Inspiration Collection</Typography>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 6 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Typography>
        <Container>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <Box component="img" src={rasm1} sx={{ width: '100%', maxWidth: '355px', height: 400, objectFit: 'cover', borderTopLeftRadius: 100 }} />
            </Grid>
            <Grid item xs={12} md={4}>
              <Box component="img" src={rasm2} sx={{ width: '100%', maxWidth: '355px', height: 500, objectFit: 'cover' }} />
            </Grid>

            <Grid item xs={12} md={4}>
              <Box component="img" src={rasm3} sx={{ width: '100%', maxWidth: '355px', height: 400, objectFit: 'cover', borderBottomRightRadius: 100 }} />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: '#f4f7f9', py: 10, overflow: 'hidden' }}>
        <Container>
          <Grid container spacing={4} alignItems="center">

            <Grid item xs={12} md={6}>
              <Box sx={{ maxWidth: 650 }}>
                <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#333', mb: 3 }}>
                  Beautify Your Space
                </Typography>
                <Typography variant="body1" sx={{ color: '#666', mb: 4, lineHeight: 1.8 }}>
                  Do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </Typography>
                <Button
                  variant="contained"
                  sx={{ bgcolor: '#004c6d', px: 4, py: 1.5, borderRadius: 3, textTransform: 'none', fontWeight: 'bold', '&:hover': { bgcolor: '#003a54' } }} >
                  LEARN MORE
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ position: 'absolute', right: -20, top: '20%', width: 300, height: 300, bgcolor: '#0e5a42',}} />
                <Box component="img" src={rasmBeautify} sx={{ width: '100%', maxWidth: 400, height: 500, objectFit: 'cover', borderRadius: '100px 20px 100px 20px', position: 'relative', zIndex: 2, boxShadow: '0px 20px 40px rgba(0,0,0,0.1)'}}/>
              </Box>
            </Grid>

          </Grid>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Typography variant="h4" textAlign="center" fontWeight="bold" gutterBottom>
          Browse The Range
        </Typography>
        <Typography variant="body1" textAlign="center" color="textSecondary" sx={{ mb: 5 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Typography>

        <Grid container spacing={4}>
          {[
            { name: 'Dining', img: rasm4 },
            { name: 'Living', img: rasm5 },
            { name: 'Bedroom', img: rasm6 }
          ].map((room) => (
            <Grid item xs={12} md={4} key={room.name}>
              <Card sx={{ borderRadius: 3, boxShadow: 0, bgcolor: 'transparent' }}>
                <CardMedia component="img" height="450" image={room.img} alt={room.name} sx={{ borderRadius: 3, objectFit: 'cover' }} />
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" fontWeight="bold">{room.name}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: '#fff', py: 8 }}>
        <Container>
          <Typography variant="h4" textAlign="center" fontWeight="bold" gutterBottom>
            How It Works
          </Typography>
          <Typography variant="body1" textAlign="center" color="textSecondary" sx={{ mb: 5 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </Typography>

          <Grid container spacing={4}>
            {[
              { id: 1, title: 'Purchase Securely', img: rasm7 },
              { id: 2, title: 'Ships From Warehouse', img: rasm8 },
              { id: 3, title: 'Style Your Room', img: rasm9 }
            ].map((step) => (
              <Grid item xs={12} md={4} key={step.id} textAlign="center">
                <Box sx={{ position: 'relative', mb: 2 }}>
                  <Box component="img" src={step.img} sx={{ width: '100%', height: 250, borderRadius: 4, objectFit: 'cover' }} />
                  <Box sx={{ position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)', bgcolor: '#000', color: '#fff', width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>
                    {step.id}
                  </Box>
                </Box>
                <Typography variant="h6" fontWeight="bold" sx={{ mt: 4 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: '#f0f4f8', py: 10, textAlign: 'center' }}>
        <Container maxWidth="sm">
          <Typography variant="h4" fontWeight="bold" gutterBottom>Join Our Mailing List</Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
            Sign up to receive inspiration, product updates, and special offers from our team.
          </Typography>
          <Box sx={{ display: 'flex', gap: 0 }}>
            <TextField fullWidth placeholder="example@gmail.com" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: '4px 0 0 4px' }} />
            <Button variant="contained" sx={{ bgcolor: '#004c6d', px: 4, borderRadius: '0 4px 4px 0', textTransform: 'none' }} >
              Submit
            </Button>
          </Box>
        </Container>
      </Box>

    </Box>
  );
};

export default FurniturePage;