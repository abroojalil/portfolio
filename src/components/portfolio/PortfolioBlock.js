import React from 'react';
import {Box} from "@mui/material";

function PortfolioBlock(props) {
   const {title, description} = props;
   return (
      <Box display={'flex'} flexDirection={'column'} alignItems={'center'} textAlign={'center'} px={'2rem'} py={'2rem'}>
         <h1 style={{fontSize: '2rem'}}>{title}</h1>
         <p style={{fontSize: '1.2rem', maxWidth: '32rem'}}>{description}</p>
      </Box>
   );
}

export default PortfolioBlock;
