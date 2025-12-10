import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  layout('./routes/main-layout.tsx', [
    route('login', './routes/login.tsx'),
    layout('./routes/authed-layout.tsx', [index('./routes/home.tsx'), route(':id', './routes/game.tsx')]),
  ]),
] satisfies RouteConfig;
