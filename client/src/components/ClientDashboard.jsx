import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import useSocket from '../hooks/useSocket'
import { requestsAPI } from '../services/api'
import CreateRequestModal from './CreateRequestModal'
import RequestCard from './RequestCard'

const ClientDashboard = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const socket = useSocket()

  // Fetch all requests
  const fetchRequests = async () => {
    try {
      const response = await requestsAPI.getAll()
      setRequests(response.data)
    } catch (error) {
      console.error('Error fetching requests:', error)
      toast.error('Failed to fetch requests')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  // Socket.IO real-time updates
  useEffect(() => {
    if (socket) {
      socket.emit('join-client')

      socket.on('request_status_updated', (updatedRequest) => {
        setRequests(prevRequests => 
          prevRequests.map(request => 
            request._id === updatedRequest._id ? updatedRequest : request
          )
        )

        // Show toast notification
        if (updatedRequest.status === 'Approved') {
          toast.success('Your request has been Approved!')
        } else if (updatedRequest.status === 'Rejected') {
          toast.error(`Your request has been Rejected by the host.${updatedRequest.rejectionReason ? ` Reason: ${updatedRequest.rejectionReason}` : ''}`)
        }
      })

      return () => {
        socket.off('request_status_updated')
      }
    }
  }, [socket])

  const handleCreateRequest = async (formData) => {
    try {
      const response = await requestsAPI.create(formData)
      setRequests(prevRequests => [response.data, ...prevRequests])
      setIsModalOpen(false)
      toast.success('Request submitted successfully!')
    } catch (error) {
      console.error('Error creating request:', error)
      toast.error('Failed to submit request')
    }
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Client Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your approval requests</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <span className="text-xl">+</span>
          <span>Create New Approval</span>
        </button>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {requests.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📋</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No requests yet</h3>
            <p className="text-gray-500">Create your first approval request to get started.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {requests.map((request) => (
              <RequestCard key={request._id} request={request} />
            ))}
          </div>
        )}
      </div>

      {/* Create Request Modal */}
      <CreateRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateRequest}
      />
    </div>
  )
}

export default ClientDashboard
