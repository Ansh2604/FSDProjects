import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import './Services.css'
import { useNavigate } from "react-router-dom";
import {useEffect} from 'react'
export default function ActionAreaCard() {
  const navigate = useNavigate();  //variable to protect the page
  useEffect(() => {                                         //coding start to protect the page
    fetch("http://localhost:9090/api/v1/auth/login", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("jwt_token")}`
        }
    })
        .then(res => res.json())
        .then(data => {
            console.log(data);
            // if(data.status===401){
            //     navigate("/login")
            // }
            if (!data.isAuthenticated) {
                navigate("/login")
            }
        })
}, [])
  return (
    <div className="container user-aboutus">
        <div className="row">
            <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?online"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Multi-Currency Accounts
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Multi-currency accounts that allow users to hold and manage multiple currencies in a single account.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://assets.materialup.com/uploads/7366bb28-d261-447c-92c2-901394be4085/preview.gif"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Forex Transactions
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Make forex transactions on the go at lowest exchange rates direct from your phone.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?shopping"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Online Shopping
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Buy stuff online and pay from the wallet or use your NatWest Debit or Credit Card on the go.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://images.prismic.io/smarttask/aa0a44c7-b484-4768-9b30-e0403879cd84_livechat.gif?auto=compress,format"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Customer Support
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Customer support and educational resources to assist users in understanding currency markets.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    </div>
    <div className="row">
            <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?creditcard"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Easy Pay
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Pay accross all multiplexes and get exciting discounts and offers. check now.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://media.voguebusiness.com/photos/6166eb2543963acbf2b5216e/master/w_1600%2Cc_limit/sustainable-retailers-voguebus-know-the-origin-oct-21-story-inline-2.gif"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Retails outlets
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Not just Online, you can pay offline as well at all leading retail stores and Malls.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://images.prismic.io/philadelphia-rushstreetgaming/77eca5c2-c62d-4661-9ebc-72604a7b1bc5_Monthly-Food-Rivers+Casino+Philadelphia.gif?auto=compress,format"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Food and beverages
          </Typography>
          <Typography variant="body2" color="text.secondary">
          NatWest Pay is accepted at all leading Restaurants and food outlets.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?creditcards"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Multi-Currency Cards
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Our cards allow users to spend money in various currencies without the need for currency conversion.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    </div>
    {/* <div className="row">
            <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?rewards"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Exiciting Rewards
          </Typography>
          <Typography variant="body2" color="text.secondary">
            You earn Rewards points for each transaction you make on the wallet. which can be redeemed any time.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div> */}
    {/* <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?banking"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Buy Insurane
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Not just money service, you can also buy vehicle and health insurance in the app too.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div> */}
    {/* <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?credit"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Check Credit Score
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Check your credit score and apply for Credit Cards and Loans. No additional paperwork is required.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div> */}
    {/* <div className="col-12 col-md-6 col-lg-3 col-xl-3 my-4">
    <Card sx={{ maxWidth: 345 }} className='ho'>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://source.unsplash.com/900x600/?random"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Download now
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Just scan the QR code above or visit <a href="https://www.natwest.com/" target={'_blank'}>www.natwest.com/nwpay</a> to download the app.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div> */}
    </div>
    // </div>
  );
}