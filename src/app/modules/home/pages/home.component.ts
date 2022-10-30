import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  data = [
    {
      id: 1,
      name: "Paola",
      lastName: "Torres",
      colorNumber: "green",
      colorTag: "red",
    },
    {
      id: 2,
      name: "Fernando",
      lastName: "Lopez",
      colorNumber: "gray",
      colorTag: "blue",
    },
    {
      id: 3,
      name: "Lizeth",
      lastName: "Rivas",
      colorNumber: "red",
      colorTag: "green",
    },
    {
      id: 4,
      name: "Ximena",
      lastName: "Alvarez",
      colorNumber: "green",
      colorTag: "",
    },
    {
      id: 5,
      name: "Luis",
      lastName: "Lopez",
      colorNumber: "green",
      colorTag: "",
    },
    {
      id: 6,
      name: "Luis",
      lastName: "Lopez",
      colorNumber: "green",
      colorTag: "",
    },
    {
      id: 7,
      name: "Luis",
      lastName: "Lopez",
      colorNumber: "green",
      colorTag: "",
    },
  ];

  constructor() {}

  ngOnInit(): void {}
}
