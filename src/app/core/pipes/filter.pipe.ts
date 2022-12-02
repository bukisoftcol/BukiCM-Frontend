import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "filter",
})
export class FilterPipe implements PipeTransform {
  transform(value: any, ...args: any[]): any {
    try {
      const resultData = [];
      for (const post of value) {
        if (
          post.fullName.toUpperCase().includes(args.map((m) => m.toUpperCase()))
        ) {
          resultData.push(post);
        }
      }
      return resultData;
    } catch (error) {console.log(error);
    }
  }
}
