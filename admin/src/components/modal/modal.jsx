

export default function Modal({ openModal, setOpenModal, setProductToDelete, productToDelete, deleteProduct, setGetProducts }) {
  return (
    <>
      {openModal && (
        <div className="fixed inset-0 bg-gray-600/50 z-50 flex items-center justify-center">
          <dialog
            open
            className="bg-transparent p-0 m-0 border-none outline-none"
            style={{ position: "relative" }}
          >
            <div className="bg-white p-6 rounded-lg shadow-lg w-80 relative">
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                onClick={() => setOpenModal(false)}
              >
                ✕
              </button>
              <div className="flex justify-center mb-4">
                <div className="text-red-600">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 2a8 8 0 100 16 8 8 0 000-16zm-1 12a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm1-10a1 1 0 10-2 0v5a1 1 0 102 0V4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-center text-lg font-semibold text-gray-800 mb-2">
                Delete This Product?
              </h3>
              <p className="text-center text-gray-600 mb-6">
                Are you sure, you want to delete this product?
              </p>
              <div className="flex justify-center space-x-4">
                <button
                  className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
                  onClick={async () => {
                    if (productToDelete) {
                        await deleteProduct(productToDelete);
                        setGetProducts(prev=> prev.filter((p)=> p.id !== productToDelete));
                        setProductToDelete(null); 
                        setOpenModal(false);
                    }
                  }}
                >
                  Yes
                </button>
                <button
                  className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                  onClick={() => setOpenModal(false)}
                >
                  No
                </button>
              </div>
            </div>
          </dialog>
        </div>
      )}
    </>
  );
}