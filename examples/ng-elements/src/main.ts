import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { appConfig } from './app/app.config';
import { Type } from '@angular/core'
import { Text } from './app/components/text/text';
import { Button } from './app/components/button/button'
import { Scarefold } from './app/components/scarefold/scarefold'
import { Container } from './app/components/container/container'
import { Header } from './app/components/header/header'

interface Components {
  component: Type<any>
  selector: string
}

const cpTechComponents: Components[] = [
  {
    component: Text,
    selector: 'cp-tech-text'
  },
  {
    component: Button,
    selector: 'cp-tech-button'
  },
  {
    component: Scarefold,
    selector: 'cp-tech-scarefold'
  },
  {
    component: Container,
    selector: 'cp-tech-container'
  },
  {
    component: Header,
    selector: 'cp-tech-header'
  }
];


createApplication(appConfig).then((ref) => {
  const injector = ref.injector;
  cpTechComponents.forEach((cp) => {
    const el = createCustomElement(cp.component, { injector });
    customElements.define(cp.selector, el);
  });
})
