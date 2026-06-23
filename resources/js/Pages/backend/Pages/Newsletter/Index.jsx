import AuthenticatedLayout from "@/Layouts/backend/AuthenticatedLayout";

export default function Index({ newsletters }) {
    console.log(newsletters);

    return (
        <AuthenticatedLayout>

            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active">
                            <span className="text-primary">Leads</span>
                        </li>
                        <li className="breadcrumb-item active">Newsletter</li>
                    </ol>
                    <h4 className="main-title mb-0">Newsletter Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">
                        With Newsletter Management, users can easily handle email campaigns and subscriptions, track subscribers, manage templates, and see insights like open rates, clicks, and performance.                    </p>
                </div>
            </div>

            <div>
                <div className="mb-3">
                    <h5 className="fs-5 text-black mb-2">Subscribers List</h5>
                    <span>Get all the subscribers data from the list below.</span>
                </div>
            </div>

            <div className="w-full mt-8 mb-4">
                <table className="table table-bordered table-responsive table-custom-bg shadow w-1/2" >
                    <thead>
                        <tr className="">
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>SN</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Email</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Subscribed At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {newsletters.length === 0 ? (
                            <tr>
                                <td colSpan="100%" className="text-center fw-light">No Data Available</td>
                            </tr>
                        ) : (
                            newsletters.map((item, index) => (
                                <tr key={index} style={{ verticalAlign: 'middle' }}>
                                    <th scope="row" style={{ width: '10%' }}>{index + 1}</th>
                                    <td>{item.email}</td>
                                    <td style={{ width: '30%' }}>  {new Date(item.created_at).toISOString().slice(0, 10)}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

        </AuthenticatedLayout>
    )
}