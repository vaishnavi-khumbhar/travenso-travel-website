import { useRoutes } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { routes } from './routes';

export default function App() {
  const element = useRoutes(routes);
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{element}</MotionConfig>
    </LazyMotion>
  );
}
