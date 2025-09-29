const ConfirmationModal = ({ isOpen, onClose, onConfirm, actionType, request }) => {
  if (!isOpen) return null

  const getActionText = () => {
    return actionType === 'approve' ? 'approve' : 'reject'
  }

  const getActionColor = () => {
    return actionType === 'approve' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center mb-4">
            <div className="flex-shrink-0">
              <span className="text-3xl">
                {actionType === 'approve' ? '✅' : '❌'}
              </span>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-gray-900">
                Confirm {actionType === 'approve' ? 'Approval' : 'Rejection'}
              </h3>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500">
              Are you sure you want to {getActionText()} this request?
            </p>
            {request && (
              <div className="mt-3 p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-700">
                  <strong>Link:</strong> {request.driveLink}
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <strong>Info:</strong> {request.infoText}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              No, Cancel
            </button>
            <button
              onClick={onConfirm}
              className={`px-4 py-2 text-white rounded-md transition-colors ${getActionColor()}`}
            >
              Yes, {actionType === 'approve' ? 'Approve' : 'Reject'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmationModal
