
// function Car({color = "blue", brand}) {
//   return (
//     <h2>My {color} {brand}!</h2>
//   );
// }
// export default Car;

// --------------------------------------------------------------------------------
import { createRoot } from 'react-dom/client'

function Car({color, brand, ...rest}) {
  return (
    <h2>My {brand} {rest.model} is {color}!</h2>
  );
}
createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="red" year={1969} />
);
export default Car;