import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-basis-day",
  templateUrl: "./basis-day.component.html",
  styleUrls: ["./basis-day.component.scss"],
})
export class BasisDayComponent implements OnInit {
  isVisibleRegisters: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  visibleRegisters(): void {
    this.isVisibleRegisters = !this.isVisibleRegisters;
  }
}
