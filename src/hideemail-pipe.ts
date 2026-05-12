import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideemail'
})
export class HideemailPipe implements PipeTransform {

 transform(email: string): string {

    // validation
    if (!email || !email.includes('@')) {
      return email;
    }

    // email split
    const parts = email.split('@');
    const name = parts[0];     // umarqadri
    const domain = parts[1];  // gmail.com

    // agar naam chota ho
    if (name.length <= 2) {
      return name[0] + '***@' + domain;
    }

    const firstChar = name[0];
    const lastChar = name[name.length - 1];

    return firstChar + '***' + lastChar + '@' + domain;
  }
}

