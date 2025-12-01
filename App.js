/**
 * <div id="parent">
 *          <div id="child">
 *           <h1>I am h1 tag</h1>
 *           <h2>I am h2 tag</h2>
 *           </div>
 * </div>
 *
 * React element at the end of the day is an object which is then converted to HTML(which Browser understands) by ReactDOM
 */

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I am h1 tag"),
    React.createElement("h2", {}, "I am h2 tag"),
  ])
);

const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello World from React"
);

console.log(parent); //object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent); // render method converts object i.e heading to HTML and shows on the screen
