import PaginationComponent from "@/Components/PaginationComponent";
import AuthenticatedLayout from "@/Layouts/backend/AuthenticatedLayout";

export default function Index({ contacts, links }) {

    return (
        <AuthenticatedLayout>

            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active">
                            <span className="text-primary">Leads</span>
                        </li>
                        <li className="breadcrumb-item active">Messages</li>
                    </ol>
                    <h4 className="main-title mb-0">Messages Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">
                        With Message Management, users can handle inquiries from the Contact Us page, track messages, and manage responses efficiently.
                    </p>
                </div>
            </div>

            <div>
                <div className="mb-3">
                    <h5 className="fs-5 text-black mb-2">Messages List</h5>
                    <span>Get all the messages data from the list below.</span>
                </div>
            </div>

            <div className="grid grid-cols-2 mt-8 mb-4 gap-4">
                {contacts.length > 0 && contacts.map((contact) => {
                    return (
                        <div className="border rounded-lg p-4 bg-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-semibold">{contact.subject}</h3>
                                    <p className="text-sm text-gray-600">
                                        From: {contact.full_name} <br/>
                                        ({contact.email})
                                    </p>
                                </div>
                                <span className="text-sm text-gray-500">
                                    {new Date(contact.created_at).toLocaleString('en-US', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hour12: true,
                                    })}</span>
                            </div>
                            <p className="mt-4 text-gray-700 text-justify">{contact.message}</p>
                        </div>
                    )
                })}
            </div>
            
            <div>
                <PaginationComponent links={links} />
            </div>

        </AuthenticatedLayout>
    )
}