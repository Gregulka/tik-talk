import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'imgUrl',
})
export class ImgUrlPipe implements PipeTransform {
  transform(value: string | null): string | null {
    if (!value) {
      return null;
    }
    return `http://localhost:8000/yt-course/${value}`;
  }
}
