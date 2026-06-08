import React from 'react';
import {
  MDBCard,
  MDBCardTitle,
  MDBCardText,
  MDBCardBody,
  MDBCardImage,
  MDBRow,
  MDBCol,
  MDBBtn
} from 'mdb-react-ui-kit';
import axios from 'axios';
import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom';
export default function Cart() {
    const [apidata,setData]=useState([]);
    const [totalSum, setTotalSum] = useState(0);
    const navigate = useNavigate();
    useEffect(()=>{
        fetch("http://localhost:4000/cart").then((result)=>{
          result.json().then((data)=>{
           setData(data)
           
          })
        })
     },[])
     useEffect(() => {
        const total = apidata.reduce((acc, row) => acc + row.pprice, 0);
        // console.log(total)
         setTotalSum(total)
      }, [apidata]);
      function deletecart(pid)
      {
         const url="http://localhost:4000/cart/"+pid
        axios.delete(url).then(result => {
          console.log(result.data)
          window.location.reload(false);
        })
      }
  return (
   <div>
    {
        
        apidata.map((item)=>
            
            <MDBCard style={{ maxWidth: '540px' }}>
        <MDBRow className='g-0'>
          <MDBCol md='4'>
            <MDBCardImage src={item.pimage} fluid style={{width:"150", height:"150"}}/>
          </MDBCol>
          <MDBCol md='8'>
            <MDBCardBody>
              <MDBCardTitle>{item.pname}</MDBCardTitle>
              <MDBCardTitle>{item.pprice}</MDBCardTitle>
              <MDBBtn style={{ width:'150px',height : '40px' }}>Buy Now</MDBBtn>
              &nbsp; &nbsp;<MDBBtn onClick={()=>deletecart(item.pid)} style={{ width:'150px',height : '40px' }}>Delete</MDBBtn>
            </MDBCardBody>
          </MDBCol>
        </MDBRow>
      </MDBCard>
        )
  
    }
  <h1>Number of Items : {apidata.length}</h1>
  <h1>Total Amount : {totalSum}</h1>
  &nbsp;&nbsp;<MDBBtn>Place Order</MDBBtn>
   </div>
  );
}