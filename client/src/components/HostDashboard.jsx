import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import useSocket from '../hooks/useSocket'
import { requestsAPI } from '../services/api'
import PendingRequestCard from './PendingRequestCard'
import ConfirmationModal from './ConfirmationModal'
import RejectionModal from './RejectionModal'

const HostDashboard = () => {
  const [pendingRequests, setPendingRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [showRejection, setShowRejection] = useState(false)
  const [actionType, setActionType] = useState(null) // 'approve' or 'reject'
  const socket = useSocket()

  // Fetch pending requests
  const fetchPendingRequests = async () => {
    try {
      const response = await requestsAPI.getAll()
      const pending = response.data.filter(request => request.status === 'Pending')
      setPendingRequests(pending)
    } catch (error) {
      console.error('Error fetching pending requests:', error)
      toast.error('Failed to fetch pending requests')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPendingRequests()
  }, [])

  // Socket.IO real-time updates
  useEffect(() => {
    if (socket) {
      socket.emit('join-host')

      socket.on('new_request_submitted', (newRequest) => {
        setPendingRequests(prevRequests => [newRequest, ...prevRequests])
        toast.info('New approval request received!')
      })

      return () => {
        socket.off('new_request_submitted')
      }
    }
  }, [socket])

  const handleApprove = (request) => {
    setSelectedRequest(request)
    setActionType('approve')
    setShowConfirmation(true)
  }

  const handleReject = (request) => {
    setSelectedRequest(request)
    setActionType('reject')
    setShowConfirmation(true)
  }

  const confirmAction = () => {
    if (actionType === 'approve') {
      handleApproveRequest()
    } else if (actionType === 'reject') {
      setShowConfirmation(false)
      setShowRejection(true)
    }
  }

  const handleApproveRequest = async () => {
    try {
      await requestsAPI.update(selectedRequest._id, { status: 'Approved' })
      
      // Remove from pending list
      setPendingRequests(prevRequests => 
        prevRequests.filter(request => request._id !== selectedRequest._id)
      )
      
      setShowConfirmation(false)
      setSelectedRequest(null)
      setActionType(null)
      
      toast.success('Request approved successfully!')
    } catch (error) {
      console.error('Error approving request:', error)
      toast.error('Failed to approve request')
    }
  }

  const handleRejectRequest = async (rejectionReason) => {
    try {
      await requestsAPI.update(selectedRequest._id, { 
        status: 'Rejected', 
        rejectionReason 
      })
      
      // Remove from pending list
      setPendingRequests(prevRequests => 
        prevRequests.filter(request => request._id !== selectedRequest._id)
      )
      
      setShowRejection(false)
      setSelectedRequest(null)
      setActionType(null)
      
      toast.success('Request rejected successfully!')
    } catch (error) {
      console.error('Error rejecting request:', error)
      toast.error('Failed to reject request')
    }
  }

  const cancelAction = () => {
    setShowConfirmation(false)
    setShowRejection(false)
    setSelectedRequest(null)
    setActionType(null)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Host Dashboard</h1>
        <p className="mt-2 text-gray-600">Review and manage approval requests</p>
      </div>

      {/* Stats */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Pending Requests</h3>
            <p className="text-3xl font-bold text-primary-500 mt-2">{pendingRequests.length}</p>
          </div>
          <div className="text-4xl text-primary-200">📋</div>
        </div>
      </div>

      {/* Pending Requests List */}
      <div className="space-y-4">
        {pendingRequests.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">✅</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">All caught up!</h3>
            <p className="text-gray-500">No pending approval requests at the moment.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {pendingRequests.map((request) => (
              <PendingRequestCard
                key={request._id}
                request={request}
                onApprove={() => handleApprove(request)}
                onReject={() => handleReject(request)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={cancelAction}
        onConfirm={confirmAction}
        actionType={actionType}
        request={selectedRequest}
      />

      {/* Rejection Modal */}
      <RejectionModal
        isOpen={showRejection}
        onClose={cancelAction}
        onSubmit={handleRejectRequest}
        request={selectedRequest}
      />
    </div>
  )
}

export default HostDashboard
