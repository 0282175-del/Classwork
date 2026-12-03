import { useEffect, useState } from 'react';

const HelloComponent = ({ message, alertStyle = 'bg-transparent' }: { message: string, alertStyle?: string }) => {
    return (<div className={alertStyle}> <p>{message}</p> </div>);
}

const Sample = () => {
    const [index, setIndex] = useState<number>(0);
    const [guardian, setGuardian] = useState<number>(0);
    const [formData, setFormData] = useState({title: '', author: ''});

    const [initiative, setInitiatives] = useState<null | []> (null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect (() => {
        if(initiative === null) {
            // TODO: Call backend
            const fetchInitiatives = async () => {
                try{
                    setIsLoading(true);
                    setError(null);
                    const response = await fetch('/api/initiatives');
                    if(!response.ok) {
                        throw new Error(`Failed to retrieve initiatives.`);
                    }
                    const result = await response.json();
                    setInitiatives(result);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setIsLoading(false);
                }
            }
            //setInitiative()
        }
    }, [initiative]);

    useEffect(() => { //useEffect is a hook that runs after the component renders
       if(index >5)
        console.log(`New index: ${index}`);
    }, [index]); //the second argument is a dependency array, if any of the values in the array change, the effect will run again

     useEffect(() => {
        console.log(`Guardian changed: ${guardian}`);
    }, [guardian]);

    useEffect(() => {
        if (index === guardian)
            console.log('Me too');
    }, [index, guardian]);

    const onClickButton = () => {
        setIndex(index + 1);
        console.log(index);
    }

    const onClickButton2 = () => {
        setGuardian(guardian +1);
        //console.log(index);
    }

    const handleChange = (event) => {
        const {name, value } = event.target;
        setFormData({...formData, [name]: value});
        console.log(value);
    }
    
    if(isLoading) {
        return (
            <div className="container py-5 text-center">
                <h1>Loading data...</h1>
            </div>
        );
    }
    if(error) {
        return (
            <div className="alert alert-danger">
                <h4 className="alert-heading fw-bold mb-1">{error}</h4>
            </div>
        );
    }
    return (
        <>
            <div>
                <form>
                    <div>
                        <label>Initiative Title:</label>
                        <input 
                            type="text" 
                            name="title" 
                            className="form-control" 
                            placeholder="input title"
                            value={formData.title} 
                            onChange={handleChange} 
                            required
                        />
                    </div>
                    <div className ='text-black'>
                        <label> Author</label>
                        <input 
                            type="text" 
                            name="author"
                            className="form-control"
                            placeholder="input author"
                            value={formData.author}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-success px-4">Submit</button>
                </form>
            </div>

            <div className="flex flex-col flex-1 items-center justify-center bg-white font-sans">
                {initiative && (
                    <div> 
                        {initiative?.map((initv) => {
                            return(<div key={initv.id}>
                                    <p> {initv?.id ?? 'NOID'}</p>
                                    <p> {initv?.title ?? 'TBD'}</p>
                                </div>);
                        })
                    }
                    </div>    
                )}
            </div>


            <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <HelloComponent message={`Hello world ${index}`} />
                <button className="btn btn-sm" onClick={onClickButton}> Click me {index % 2 === 0 ? 'Even' : 'Odd'} </button>

                <button className="btn btn-sm" onClick={onClickButton2}> Click Guardian </button>
                {index % 10 === 0 && <HelloComponent message={`Gotcha`} />}
                {index % 10 === 0 ? <HelloComponent message={`Gotcha`} /> : <HelloComponent message={`Not Gotcha`} />}
            </div>
        </>
    );
}

export default Sample;