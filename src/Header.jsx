import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
    <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Roter</Navbar.Brand>
          <Nav className="me-auto">
            <Link style={{textDecoration:'none'}} className='text-white ms-2' to={'/'}>Home</Link>
            <Link style={{textDecoration:'none'}} className='text-white ms-2' to={'/about'}>About</Link>
            <Link style={{textDecoration:'none'}} className='text-white ms-2' to={'/contact'}>Contact</Link>
            <Link style={{textDecoration:'none'}} className='text-white ms-2' to={'/blog'}>Blog</Link>
            <Link style={{textDecoration:'none'}} className='text-white ms-2' to={'/testomonial'}>Testimonial</Link>
        
          </Nav>
        </Container>
      </Navbar>
   </>
  )
}

export default Header