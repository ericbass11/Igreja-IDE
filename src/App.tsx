/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Home } from './pages/Home';
import { Sobre } from './pages/Sobre';
import { Conteudo } from './pages/Conteudo';
import { Cursos } from './pages/Cursos';
import { AoVivo } from './pages/AoVivo';
import { Participe } from './pages/Participe';
import { Contribuir } from './pages/Contribuir';
import { Admin } from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="conteudo" element={<Conteudo />} />
          <Route path="cursos" element={<Cursos />} />
          <Route path="ao-vivo" element={<AoVivo />} />
          <Route path="participe" element={<Participe />} />
          <Route path="contribuir" element={<Contribuir />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
