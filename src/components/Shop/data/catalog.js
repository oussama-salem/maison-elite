import products from "./items.json";
import coffeeMachine from "../../../assets/imgs/img1.jpg";
import airFryer from "../../../assets/imgs/Family Air Fryer.jpg";
import wallMirror from "../../../assets/imgs/Decorative Wall Mirror.jpg";
import tableLamp from "../../../assets/imgs/Soft Table Lamp.jpg";
import vacuum from "../../../assets/imgs/Cordless Vacuum.jpg";
import blender from "../../../assets/imgs/High-Speed Blender.jpg";
import wallClock from "../../../assets/imgs/Minimal Wall Clock.jpg";
import cushions from "../../../assets/imgs/Textured Cushion Set.jpg";

const productImageByName = {
  "Compact Coffee Machine": coffeeMachine,
  "Family Air Fryer": airFryer,
  "Decorative Wall Mirror": wallMirror,
  "Soft Table Lamp": tableLamp,
  "Cordless Vacuum": vacuum,
  "High-Speed Blender": blender,
  "Minimal Wall Clock": wallClock,
  "Textured Cushion Set": cushions,
};

const catalogItems = products.map((product) => ({
  ...product,
  imgUrl: productImageByName[product.name] || product.imgUrl,
}));

export default catalogItems;