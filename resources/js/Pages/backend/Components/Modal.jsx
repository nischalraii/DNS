
const Modal = ({ isOpen, toggleEdit ,title, children }) => {


    if (!isOpen) return null;

    return (
        <>
            <div className={`modal fade ${isOpen ? "show" : ""}`} tabIndex="-1" style={{ display: isOpen ? "block" : "none" }}>
                <div className="modal-dialog modal-dialog-centered modal-md">
                    <div className="modal-content">
                        {/* Modal Header */}
                        <div className="modal-header">
                            <h5 className="modal-title">{title??''}</h5>
                            <button type="button" className="btn-close" onClick={toggleEdit}></button>
                        </div>

                        {/* Modal Body */}
                        <div className="modal-body">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <div className="modal-backdrop fade show"></div>}
        </>
    );
};

export default Modal;
