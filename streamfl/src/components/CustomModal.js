import React from "react";

function CustomModal() {
  return (
    <div className="custom-modal" style={{ display: "none" }}>
      <div className="modal-dialog bg-white text-dark p-4 rounded">
        <button type="button" className="btn-close float-end"></button>
        <div id="modalBody"></div>
      </div>
    </div>
  );
}

export default CustomModal;
