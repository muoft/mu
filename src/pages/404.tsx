import { Card, ScrollTop, SiteFooter, SiteHeader } from '../components/common';
import { Link } from "react-router-dom";

export default () => {
    return <>
        <SiteHeader active="" />
        <Card className='d-flex flex-column gap-3 text-center py-5' maxWidth={560}>
            <h1>404</h1>
            <h3>Page Not Found. Sorry!</h3>
            <p>
                The page you are looking for may have been removed, had its <br />name changed, or is temporarily unavailable.
            </p>
            <Link to="/" className='btn btn-outline-dark py-2 mt-1 align-self-center'>Back To Home</Link>
        </Card>

        <SiteFooter />
        <ScrollTop />
    </>
};
