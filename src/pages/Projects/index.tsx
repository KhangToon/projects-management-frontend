import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { ProjectStatus } from '../../types';
import type { ProjectDto, PagedResultDto } from '../../types';
import { FaPlus, FaSpinner, FaEdit, FaTrash } from 'react-icons/fa';
import './ProjectList.css';

const Projects = () => {
    const [projects, setProjects] = useState<ProjectDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const response = await api.get<PagedResultDto<ProjectDto>>('/api/app/project');
            setProjects(response.data.items);
        } catch (err: any) {
            console.error(err);
            setError('Failed to load projects. Ensure backend is running.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const getStatusColor = (status: ProjectStatus) => {
        switch (status) {
            case ProjectStatus.NotStarted: return 'var(--text-secondary)';
            case ProjectStatus.InProgress: return 'var(--accent-primary)';
            case ProjectStatus.Completed: return '#10b981'; // Green
            default: return 'var(--text-secondary)';
        }
    };

    const getStatusLabel = (status: ProjectStatus) => {
        // Check if status comes as string or number
        const s = Number(status);
        switch (s) {
            case 0: return 'Not Started';
            case 1: return 'In Progress';
            case 2: return 'Completed';
            default: return 'Unknown';
        }
    };

    return (
        <div className="project-page">
            <div className="page-header">
                <h1>Projects</h1>
                <button className="btn-primary">
                    <FaPlus style={{ marginRight: '8px' }} /> New Project
                </button>
            </div>

            {loading ? (
                <div className="loading-state">
                    <FaSpinner className="spinner" /> Loading...
                </div>
            ) : error ? (
                <div className="error-state glass-panel">
                    <p>{error}</p>
                    <button onClick={fetchProjects} className="btn-secondary">Retry</button>
                </div>
            ) : projects.length === 0 ? (
                <div className="empty-state glass-panel">
                    <h3>No Projects Found</h3>
                    <p>Get started by creating a new project.</p>
                </div>
            ) : (
                <div className="project-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card glass-panel">
                            <div className="card-header">
                                <h3>{project.name}</h3>
                                <span className="status-badge" style={{ color: getStatusColor(project.status), borderColor: getStatusColor(project.status) }}>
                                    {getStatusLabel(project.status)}
                                </span>
                            </div>
                            <p className="description">{project.description || 'No description'}</p>
                            <div className="dates">
                                <span>Start: {new Date(project.startDate).toLocaleDateString()}</span>
                                <span>End: {new Date(project.endDate).toLocaleDateString()}</span>
                            </div>
                            <div className="card-actions">
                                <button className="icon-btn"><FaEdit /></button>
                                <button className="icon-btn danger"><FaTrash /></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Projects;
