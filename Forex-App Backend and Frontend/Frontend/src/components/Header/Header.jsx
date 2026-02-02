import React from 'react'
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import './Header.css'

export default function Header() {
  return (
    <div>

<Navbar collapseOnSelect expand="lg" variant="dark" style={{ fontSize: "20px", color: "white", background: "#631C82" }}>
        <Container className='Containers ' >
          {/* <Navbar.Brand href="/" data-testid="herounit" >BankCredible</Navbar.Brand>
           */}
           <a class="navbar-brand img-fluid" id='nwlogo' href="/">
           <img src="https://pbs.twimg.com/profile_images/1626490187952824320/fo8JXaFz_400x400.png" alt="Logo" id='nwlogo' />
            <h5>NW-Multi Currency</h5></a>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="ms-auto">
            <Nav.Link href="/" style={{ color: "white" }}>Home</Nav.Link>
              
              <Nav.Link eventKey={2} href="/contactus" style={{ color: "white" }}>Contact Us</Nav.Link>
              <Nav.Link href="/aboutus" style={{ color: "white" }}>About Us</Nav.Link>
              <Nav.Link href="/services" style={{ color: "white" }}>Services</Nav.Link>
              <Nav.Link href="/currencyconverter" style={{ color: "white" }}>Currency Converter</Nav.Link>         
              
            <Nav.Link href="/Login" style={{ color: "white" }}>Login</Nav.Link>
              <Nav.Link href="/signup" style={{ color: "white" }}>Sign Up</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

    </div>
  )
}

