import { useState } from 'react'

const RejectionModal = ({ isOpen, onClose, onSubmit, request }) => {
  const [rejectionReason, setRejectionReason] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!rejectionReason.trim()) {
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(rejectionReason.trim())
      setRejectionReason('')
    } catch (error) {
      console.error('Error submitting rejection:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setRejectionReason('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center mb-4">
            <div className="flex-shrink-0">
              <span className="text-3xl">❌</span>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-gray-900">
                Rejection Reason
              </h3>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-3">
              Please provide a reason for rejecting this request:
            </p>
            {request && (
              <div className="mb-3 p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-700">
                  <strong>Link:</strong> {request.driveLink}
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <strong>Info:</strong> {request.infoText}
                </p>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="rejectionReason" className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Rejection
              </label>
              <textarea
                id="rejectionReason"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Please explain why this request is being rejected..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                required
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !rejectionReason.trim()}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-md transition-colors"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Rejection'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default RejectionModal
