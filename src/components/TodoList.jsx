import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Todo from './Todo';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {  useState , useEffect, useMemo} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useSnackBar } from '../context/SnackBarContext';
import { useTodods } from '../context/TodosContext';


export default function TodoList() {
    let btnStyle = {
        border: '1px solid #fff',
        color: '#fff',
    };

    const { todos, dispatch } = useTodods();
    const { showHideSnackBar } = useSnackBar();
    const [inputValue, setInputValue] = useState('');
    const [displayedTodoType, setDisplayTodoType] = useState("all");
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [dialogTodo,setDialogTodo] = useState(null);
    const [showUpdateDialog, setShowUpdateDialog] = useState(false);
    const [updateTodo, setUpdateTodo] = useState({ title: '', details: '' });

    const todosNotCompleted =useMemo(() => {
        return todos?.filter((t) => {
            return !t.completed ;
        }) || [];
    }, [todos]);

    const todosCompleted = useMemo(() => {
        return todos?.filter((t) => {
            return t.completed ;
        }) || [];
    }, [todos]);

    let todosToBeRender = todos;
    if(displayedTodoType === "completed") {
        todosToBeRender = todosCompleted;
    }
    else if(displayedTodoType === "not-completed") {
        todosToBeRender = todosNotCompleted;
    }
    else {
        todosToBeRender = todos;
    }

    function changeDisplayTodoType (e) {
            setDisplayTodoType(e.target.value);
    }

    useEffect(() => {
        dispatch({type: "getTodos"});
    }, [ dispatch]);

    function openDeleteDialog (todo){
        setDialogTodo(todo);
        setShowDeleteDialog(true);
    }

    function openUpdateDialog(todo) {
        setDialogTodo(todo);
        setUpdateTodo({ title: todo?.title ?? '', details: todo?.details ?? '' });
        setShowUpdateDialog(true);
    }
    
    

    function handleClikedAdded() {
        if(inputValue.trim() === "") return;
        dispatch({ type: "added", payload: { newTitle : inputValue } });
        setInputValue('');
        showHideSnackBar("تم الإضافة بنجاح");
    }

    function handleClickedDeleted() {
        dispatch({ type: "deleted", payload: { id: dialogTodo.id } });
    }

    function handleClickedUpdated() {
        dispatch({ type: "updated" , payload: { id: dialogTodo.id, newTitle: updateTodo.title, newDetails: updateTodo.details } });
    }

    const todoList = todosToBeRender?.map(todo => {
        return (
            <Todo key={todo.id} todo={todo} showDialogDelete={openDeleteDialog} showDialogUpdate={openUpdateDialog}/>
        );
    });

    return (
        <>
            {/* Start Delete Dialog */}
            <Dialog
                open={showDeleteDialog}
                onClose={() => setShowDeleteDialog(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                role="alertdialog"
                style={{ direction: 'rtl' }}
            >
                <DialogTitle id="alert-dialog-title">
                    {"هل أنت متأكد من رعبتك في حذف المهمة ؟"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        عند الضغط على "موافق" سيتم حذف المهمة نهائياً ولن تتمكن من استعادتها مرة أخرى.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setShowDeleteDialog(false)} autoFocus>
                        إغلاق
                    </Button>
                    <Button onClick={() => {
                        setShowDeleteDialog(false);
                        handleClickedDeleted();
                        showHideSnackBar("تم الحذف بنجاح");
                    }}>
                        نعم , قم بالحذف
                    </Button>
                </DialogActions>
            </Dialog>
            {/* End Delete Dialog */}

            {/* Start Update Dialog */}
            <Dialog
                open={showUpdateDialog}
                onClose={() => setShowUpdateDialog(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                role="alertdialog"
                style={{ direction: 'rtl' }}
            >
                <DialogTitle id="alert-dialog-title">
                    {"تعديل المهمة"}
                </DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="title"
                        name="title"
                        label="عنوان المهمة"
                        type="text"
                        fullWidth
                        variant="standard"
                        value={updateTodo.title}
                        onChange={(e) => setUpdateTodo({ ...updateTodo, title: e.target.value })}
                    />
                    <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="details"
                        name="details"
                        label="تفاصيل المهمة"
                        type="text"
                        fullWidth
                        variant="standard"
                        value={updateTodo.details}
                        onChange={(e) => setUpdateTodo({ ...updateTodo, details: e.target.value })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setShowUpdateDialog(false)} autoFocus>
                        إغلاق
                    </Button>
                    <Button onClick={() => {
                        setShowUpdateDialog(false);
                        handleClickedUpdated();
                        showHideSnackBar("تم التعديل بنجاح");
                    }}>
                        نعم , قم بالتحديث
                    </Button>
                </DialogActions>
            </Dialog>
            {/* End Update Dialog */}\

            <Container maxWidth="md" sx={{ width: '100%', px: { xs: 0, sm: 2 }, py: { xs: 1, sm: 2 } }}>
                <Card sx={{
                    width: '100%',
                    minWidth: 0,
                    background: 'linear-gradient(135deg, #4527a0, #673ab7)',
                    color: '#fff',
                    maxHeight: { xs: '82vh', sm: '85vh' },
                    overflowY: 'auto',
                    borderRadius: 4,
                    boxShadow: '0 18px 40px rgba(20, 15, 60, 0.35)',
                }}>
                    <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } }}>
                            مهامي
                        </Typography>
                        <Divider sx={{ marginY: 2, backgroundColor: '#fff', marginTop: '30px' }} />

                        {/* Start Filter Buttons */}
                        <ToggleButtonGroup
                            className="filter-group"
                            exclusive
                            aria-label="text alignment"
                            value={displayedTodoType}
                            onChange={changeDisplayTodoType}
                            sx={{ direction: 'ltr', mb: 2 }}
                        >
                            <ToggleButton value="completed" aria-label="left aligned" className="filter-btn" style={btnStyle}>
                                منجز
                            </ToggleButton>
                            <ToggleButton value="not-completed" aria-label="centered" className="filter-btn" style={btnStyle}>
                                غير منجز
                            </ToggleButton>
                            <ToggleButton value="all" aria-label="right aligned" className="filter-btn" style={btnStyle}>
                                الكل
                            </ToggleButton>
                        </ToggleButtonGroup>
                        {/* End Filter Buttons */}

                        {/* Start Todo Items */}
                        {todoList}
                        {/* End Todo Items */}

                        {/* Start Add Todo Form */}
                        <Grid container spacing={2} sx={{ marginTop: '30px' }}>
                            <Grid size={{ xs: 12, sm: 8 }}>
                                <TextField
                                    id="outlined-basic"
                                    label="عنوان المهمة"
                                    variant="outlined"
                                    fullWidth
                                    sx={{
                                        bgcolor: '#fff',
                                        borderRadius: '4px',
                                        '& .MuiOutlinedInput-root': {
                                            '& fieldset': {
                                                borderColor: '#000',
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#000',
                                            },
                                            '&.Mui-focused fieldset': {
                                                borderColor: '#000',
                                            },
                                        },
                                        '& .MuiInputLabel-root': {
                                            color: '#000',
                                        },
                                        '& .MuiInputLabel-root.Mui-focused': {
                                            color: '#000',
                                        },
                                    }}
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Button variant="contained" onClick={handleClikedAdded} sx={{ width: '100%', height: '100%', minHeight: '56px', backgroundColor: '#311b92', color: '#fff', border: 'none', fontWeight: 'bold', fontSize: { xs: '0.95rem', sm: '1rem' }, '&:hover': { backgroundColor: '#1e165b' } }}>
                                    إضافة مهمة
                                </Button>
                            </Grid>
                        </Grid>
                        {/* End Add Todo Form */}

                    </CardContent>
                </Card>
            </Container>
        </>
    );
}
