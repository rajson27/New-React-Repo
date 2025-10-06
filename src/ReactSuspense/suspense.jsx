import { Suspense, lazy } from 'react';

const Header = lazy(() => import('./header'));
const Content = lazy(() => import('./content'));
const Sidebar = lazy(() => import('./sidebar'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Header />
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <Content />
        </div>
      </Suspense>
    </div>
  );
}

export default App;


// --------------------------------------------------------------------------------------------


// import { createRoot } from 'react-dom/client';
// import { Suspense, lazy } from 'react';

// const Cars = lazy(() => import('./Cars'));

// function App() {
//   return (
//     <div>
//       <Suspense fallback={<div>Loading...</div>}>
//         <Cars />
//       </Suspense>
//     </div>
//   );
// }
// export default App;
