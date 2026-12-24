
export default function Price({ oldPrice, newPrice }) {
  let oldStyles = {
    textDecoration: "line-through",
  };

  let newStyles = {
    fontWeight: "bold",
  };

  let styles = {
    backgroundColor: "#e0c367",
    minHeight: "30px",
    borderBottomLeftRadius: "12px",
    borderBottomRightRadius: "12px",
    padding: "8px 5px",
    marginLeft: "-10px",
    marginRight: "-10px",
    marginTop: "auto",
    textAlign: "center",
    boxSizing: "border-box",
  };

  return (
    <div style={styles}>
      <span style={oldStyles}>₹{oldPrice}</span>
      &nbsp;&nbsp;&nbsp;
      <span style={newStyles}>₹{newPrice}</span>
    </div>
  );
}

